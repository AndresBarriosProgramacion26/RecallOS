# RecallOS
A browser-local notebook with ranked keyword search and automatic category suggestions. No account or API key required. Notes are stored unencrypted in localStorage for this origin. Clearing site data removes them. Export files contain plain text. Never commit personal exports.

## Run
The repository includes model files. If using the smaller source ZIP, run `sh setup-ai.sh` first. Then run `python3 -m http.server 3000 --directory docs` and open http://localhost:3000.

## Build
Use Node 22+, Python 3 and zip. Run `npm ci --prefix work` then `python3 work/build.py`. Edit work/app for UI and logic. Run `node work/test.cjs` with the server running and Chromium installed at /usr/bin/chromium.
For GitHub Pages choose main and /docs. Inter and Lucide notices are embedded in the HTML.

## Semantic search
If model files are missing, run sh setup-ai.sh to install and verify the model and runtime. Serve docs with same-origin workers and WebAssembly enabled. Run node work/semantic.cjs to test locally. Run sh package.sh to regenerate the source download.
The first search loads about 34 MB from this site. Xenova/all-MiniLM-L6-v2 (Apache 2.0) uses ONNX Runtime Web 1.17.3 (MIT). Search compares normalized embeddings for up to 254 wordpieces per note, favoring English. Keyword search covers full notes. AI ranks notes and shows a matching excerpt, with no text generation. Toggle Local AI to disable. Export JSON before moving domains and import on the new origin.
