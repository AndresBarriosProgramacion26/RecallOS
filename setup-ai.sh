#!/bin/sh
set -eu
mkdir -p docs/ai
for f in vocab.txt onnx/model_quantized.onnx; do
 curl -fsSL "https://huggingface.co/Xenova/all-MiniLM-L6-v2/resolve/main/$f" -o docs/ai/${f##*/}
done
for f in ort.wasm.min.js ort-wasm-simd.wasm; do
 curl -fsSL "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.17.3/dist/$f" -o docs/ai/$f
done
sha256sum -c checksums.txt
