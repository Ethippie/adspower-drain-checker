# AdsPower Drain Checker by @Ethippie

Open index.html locally or publish **only index.html** on a static HTTPS host. No dependencies or wallet connection. Try an example uses the public address from Investigation 002. The tool does not monitor new activity or diagnose key compromise.

The build uses the original Routescan snapshot. To reproduce it, place the supplied all_window_transfers.csv next to template.html and build.py, then run python3 build.py. The interface and charts are designed for this exact snapshot. Run node test.cjs to exercise the JavaScript with mock DOM elements. No network required.

The published sample uses January native transfers and December native transfers to 0xfed4…3408. The wider search includes ERC-20 logs and additional recipients. Potential spam and tracked senders are excluded by build.py. Matches do not establish attribution.
