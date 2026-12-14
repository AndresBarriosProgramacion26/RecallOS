# Contributing to RecallOS

Search existing issues before opening a bug or proposing a feature. Use fictional memories in all examples. Never upload backups, keys or personal information.

1. Fork the repository, clone your fork and create a branch with `git switch -c improve-search`.
2. Install dependencies with `npm ci --prefix work`. Use Python 3, Node 22+, Chromium and zip.
3. Edit the interface in `work/app`, build logic in `work/build.py` or search worker in `docs/ai/search.js`. Keep notes and queries on device.
4. Run `python3 work/build.py` and `node work/semantic.cjs`. Start the server described in the README before running `node work/test.cjs`. Check keyboard access and narrow screens.
5. Run `sh package.sh` after source changes. Review the diff, commit your changes, push the branch to your fork and open a pull request against the default branch. Include the issue number and test results.

Good first contributions include improving mobile keyboard navigation and testing search with multilingual examples. Contributions use the project's MIT license. Preserve third-party notices.
