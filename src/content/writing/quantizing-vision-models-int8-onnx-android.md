---
title: "Quantizing Vision Models to INT8 ONNX for Android Phones"
shortTitle: "INT8 ONNX Quantization for Android"
date: "2026-12-27"
category: "Scholar Guide"
readingTime: "11 min read"
summary: "Step-by-step engineering guide to exporting PyTorch vision models to static INT8 ONNX for 2 to 4 GB Android phones, with field calibration and macro-F1 auditing."
tags:
  - Edge AI
  - ONNX Runtime
  - Quantization
  - Android
keywords:
  - INT8 ONNX quantization Android
  - PyTorch ONNX static quantization
  - edge AI mobile computer vision
  - MobileNetV3 ONNX Runtime Android
  - XNNPACK NNAPI quantization
  - post-training quantization crop disease
  - offline agricultural AI deployment
  - IIT Madras Zanzibar
image: "/images/writing/int8-onnx-android-vision.webp"
imageAlt: "Embedded system-on-chip hardware module photographed on a white studio background, Photo by Antti Lukats, Wikimedia Commons, CC0 1.0"
---

A vision classifier trained in PyTorch on a workstation GPU rarely fits inside a modest Android handset in East Africa. Many phones carried by extension officers and smallholder farmers offer 2 to 4 GB of total RAM, shared across the operating system, messaging apps, and camera buffers. Exporting an unquantized FP32 model consumes disk space, drains battery charge quickly, and triggers out-of-memory kills during inference.

Converting trained weights and activations from 32-bit floating point to 8-bit integer arithmetic cuts model size roughly fourfold and speeds up CPU execution through XNNPACK and NNAPI on ARM cores. In SAAIL Lab, this same workflow powers offline browser and mobile demos including **Ubora-AI**, the **Maize Foliar Inspector**, and our live WebAssembly classifiers on [saaillab.github.io/tools](https://saaillab.github.io/tools/#live-demo). This guide walks through choosing a quantization method, calibrating with leak-free field images, and verifying that minority disease classes survive compression. It builds directly on [Adapting AI for Resource-Constrained Africa](/writing/adapting-ai-resource-constrained-africa/) and [How to Split Agricultural Image Datasets Without Data Leakage](/writing/how-to-split-agricultural-image-datasets-without-data-leakage/).

## 1. Why FP32 Models Struggle on Field Android Hardware

Weight storage tells only half the story. During a forward pass, convolutional layers allocate activation tensors, workspace buffers, and preprocessing arrays in memory. On a 2 GB Android device where the operating system reserves over 1 GB, an app holding a 100 MB FP32 backbone plus decoded camera frames quickly loses stability.

Moving from FP32 to INT8 changes four practical limits at once:

- **Storage and transfer:** A MobileNetV3-Small checkpoint drops from about 10 MB in FP32 to under 3 MB in INT8, making downloads realistic over slow mobile links.
- **Peak memory:** Quantized activation buffers occupy one quarter the bytes of FP32 tensors, leaving headroom for high-resolution camera capture.
- **Latency on ARM CPUs:** Integer matrix kernels in ONNX Runtime Mobile use NEON SIMD instructions and XNNPACK backends that run faster than unoptimized floating-point loops.
- **Offline reliability:** Compact binaries execute locally without recurring cloud API bills or cellular coverage during harvest sorting.

## 2. Picking Static PTQ, Dynamic PTQ, or QAT

Not every quantization routine suits convolutional vision models. Dynamic quantization converts weights to INT8 ahead of time but quantizes activations on the fly, which helps transformer linear layers far more than CNN convolutions. Choose the method that matches your architecture and error tolerance:

| Method | Weights and Activations | Calibration Needed | Best Use Case |
| :--- | :--- | :--- | :--- |
| Dynamic PTQ | INT8 weights, runtime activation scale | None | Linear-heavy NLP or small MLP layers |
| Static PTQ | INT8 weights and calibrated activations | 200 to 500 representative field images | MobileNet, ResNet, and Edge CNNs on Android |
| Quantization-Aware Training | Fake INT8 nodes during fine-tuning | Full training split | Recovery when Static PTQ drops minority recall |
| Mixed Precision | Sensitive head or first layer left in FP16 or FP32 | Representative field images | Small models showing sharp calibration loss |

Start with **Static Post-Training Quantization** on a clean validation set. Move to QAT or keep the first convolution and final classification head in FP32 only after measuring real per-class drops.

## 3. Exporting PyTorch to ONNX Safely

Freeze batch normalization statistics in `eval()` mode, use a fixed input shape, and keep opset compatibility aligned with ONNX Runtime Mobile. For a 224-by-224 RGB classifier:

```python
import torch
import onnx

model.eval()
dummy_input = torch.randn(1, 3, 224, 224)

torch.onnx.export(
    model,
    dummy_input,
    "crop_classifier_fp32.onnx",
    input_names=["input"],
    output_names=["logits"],
    opset_version=17,
    do_constant_folding=True,
)

onnx_model = onnx.load("crop_classifier_fp32.onnx")
onnx.checker.check_model(onnx_model)
```

Before quantizing, run the pre-processing graph optimizer shipped with ONNX Runtime. That pass fuses batch normalization layers, infers tensor shapes, and removes dead nodes that otherwise confuse quantizers:

```bash
python -m onnxruntime.quantization.preprocess \
  --input crop_classifier_fp32.onnx \
  --output crop_classifier_prep.onnx
```

## 4. Calibrating Static INT8 With Real Field Images

Calibration sets activation min and max ranges. This step fails quietly if you feed studio images, synthetic random tensors, or samples borrowed from the final test split. Instead, draw 200 to 500 stratified images strictly from the **training** side of your grouped split, covering bright midday sun, shaded canopy, motion blur, and every minority disease class.

```python
import numpy as np
from pathlib import Path
from PIL import Image
from onnxruntime.quantization import (
    CalibrationDataReader,
    QuantFormat,
    QuantType,
    quantize_static,
)


class FieldImageReader(CalibrationDataReader):
    def __init__(self, image_paths):
        self.paths = list(image_paths)
        self.index = 0
        self.mean = np.array([0.485, 0.456, 0.406], dtype=np.float32)
        self.std = np.array([0.229, 0.224, 0.225], dtype=np.float32)

    def get_next(self):
        if self.index >= len(self.paths):
            return None
        path = self.paths[self.index]
        self.index += 1
        img = Image.open(path).convert("RGB").resize((224, 224))
        arr = np.asarray(img, dtype=np.float32) / 255.0
        arr = (arr - self.mean) / self.std
        tensor = np.transpose(arr, (2, 0, 1))[np.newaxis, :, :, :]
        return {"input": tensor.astype(np.float32)}


cal_paths = sorted(Path("data/calibration_train").glob("*.jpg"))[:300]
reader = FieldImageReader(cal_paths)

quantize_static(
    model_input="crop_classifier_prep.onnx",
    model_output="crop_classifier_int8.onnx",
    calibration_data_reader=reader,
    quant_format=QuantFormat.QDQ,
    activation_type=QuantType.QUInt8,
    weight_type=QuantType.QInt8,
    per_channel=True,
)
```

Notice two settings in the call above. `QuantFormat.QDQ` inserts explicit QuantizeLinear and DequantizeLinear nodes that modern XNNPACK, NNAPI, and QNN backends handle cleanly. Enabling `per_channel=True` assigns separate scale factors per convolution filter, preserving contrast across faint leaf spots that per-tensor scaling often flattens.

## 5. Auditing Accuracy and Minority Classes After Quantization

Never ship an INT8 binary solely because overall top-1 accuracy moved less than one point. On imbalanced agricultural datasets such as **DGS-Bench**, overall accuracy leans heavily on common classes and masks silent collapse on rare blight or grading categories. Before deploying, compare FP32 and INT8 side by side on the untouched grouped test set:

- **Per-class recall and macro-F1:** Check every minority class independently. A drop over 2 percentage points on a rare disease class calls for mixed precision or QAT.
- **Confidence calibration:** Inspect top-class probability histograms and expected calibration error. Integer clipping can make wrong predictions overconfident under harsh glare.
- **Exact parity checks:** Measure the share of test frames where `argmax(fp32)` differs from `argmax(int8)` and inspect those disagreement images visually.
- **Cold-start memory and latency on target silicon:** Time the first five runs on an actual budget Android phone rather than extrapolating from laptop CPU speed.

## 6. Android Deployment Checklist for Field Apps

Once your INT8 `.onnx` file passes numerical checks, verify the mobile packaging steps before handing the app to testers:

1. **Bundle the model inside app assets** so first launch works with zero internet access, and store preprocessing constants next to the model manifest.
2. **Choose XNNPACK as the baseline CPU execution provider** in ONNX Runtime Mobile, then benchmark NNAPI per handset family because older vendor drivers sometimes fall back slowly on QDQ subgraphs.
3. **Reuse a single `OrtSession` and pre-allocated float buffer** across camera frames to avoid garbage-collection pauses during continuous scanning.
4. **Match image decoding exactly** between Python calibration and Kotlin or Dart code, paying attention to RGB channel ordering, EXIF rotation, and center-crop versus resize aspect ratio.
5. **Log abstention states clearly** so low-confidence or blurry frames prompt the user to retake the photograph instead of returning a guessed grade.

For broader background on how these design choices fit into Tanzanian crop grading and benchmark auditing, see [The ABCs of AI in Agriculture](/writing/abcs-of-ai-in-agriculture/) and our large-scale data engineering materials in [Z3003 Data Mining](/courses/z3003/).
