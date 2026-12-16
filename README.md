<div align="center">

# RecallOS

**Find a note even when you forget the words you used.**

[**Open live demo ↗**](https://wareeday.github.io/RecallOS/) · [Good first issues](https://github.com/Wareeday/RecallOS/labels/good%20first%20issue) · [Contribute](CONTRIBUTING.md) · [Report a bug](https://github.com/Wareeday/RecallOS/issues/new/choose)

</div>

[![RecallOS home with recent notes, favorites and collections](screenshots/home.png)](https://wareeday.github.io/RecallOS/)

RecallOS is a local-first notebook that runs in your browser. Save ideas, meeting notes and travel plans, organize them into collections, and search by keyword or meaning. No account or API key is required.

## Try semantic search

Open the [demo](https://wareeday.github.io/RecallOS/) with the sample notes, leave **Local AI** on and search for **vacation in Asia**. The top result is **Japan trip itinerary**, even though neither “vacation” nor “Asia” appears in the note. Turn Local AI off to compare the same query using keywords alone.

![Semantic search for vacation in Asia returns the sample itinerary for Tokyo and Kyoto](screenshots/search.png)

The first AI search downloads about 34 MB. A web worker runs [MiniLM](https://huggingface.co/Xenova/all-MiniLM-L6-v2) through ONNX Runtime Web and combines similarity scores with keyword matches. The result shows the saved text. English works best. Semantic search uses up to 254 wordpieces per note, while keyword search covers the full text.

## Keep your notes safe

Notes and queries stay on your device. The browser stores notes unencrypted in localStorage. Clearing site data removes them. Use **Export memories** before switching browsers or domains, then **Import memories** on the new site. Keep JSON backups private.

Notes saved in another tab are merged on save, so a stale tab keeps additions and deletions from other tabs instead of overwriting them. When two tabs edit the same field of one note, the other version is kept as a separate copy.

## Make your first contribution

| Area | Where to start |
| --- | --- |
| Mobile accessibility | [Add a way to dismiss the navigation drawer · #2](https://github.com/Wareeday/RecallOS/issues/2) |
| Search interface | [Prevent stale matches after a query changes · #3](https://github.com/Wareeday/RecallOS/issues/3) |
| Storage | [Protect notes from conflicting writes across tabs · #1](https://github.com/Wareeday/RecallOS/issues/1) |

Read the [contribution guide](CONTRIBUTING.md), check whether someone is already working on the issue, then fork the repo and open a focused pull request. Include steps to verify your changes with fictional notes. Reproduction reports and documentation improvements are welcome too.

## Run locally

The repository includes the built app and model files. Start a static server with Python 3.

```sh
git clone https://github.com/Wareeday/RecallOS.git
cd RecallOS
python3 -m http.server 3000 --bind 127.0.0.1 --directory docs
```

Open [localhost:3000](http://localhost:3000). If you downloaded the smaller in-app source ZIP, run `sh setup-ai.sh` first to fetch and verify the model and runtime.

### Build and test

Edit [work/app](work/app) for the interface or [docs/ai/search.js](docs/ai/search.js) for semantic retrieval. Run these commands from the project root in a second terminal with Node.js 22+, Python 3 and Chromium at `/usr/bin/chromium`.

```sh
npm ci --prefix work
python3 work/build.py
node work/test.cjs
node work/semantic.cjs
```

Run `sh package.sh` with zip installed to refresh the source download. GitHub Pages serves [docs](docs/) from the main branch.

## License

RecallOS uses the [MIT license](LICENSE). The bundled [MiniLM model](docs/ai/MiniLM-LICENSE.txt) and [ONNX Runtime](docs/ai/ORT-LICENSE.txt) retain their own licenses. The generated HTML includes the Inter and Lucide notices.
