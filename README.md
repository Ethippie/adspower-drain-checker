# AdsPower Drain Checker by @Ethippie

Open index.html locally or publish **only index.html** on a static HTTPS host. No dependencies or wallet connection. Try an example uses the public address from Investigation 002. The tool does not monitor new activity or diagnose key compromise.

The build uses the original Routescan snapshot. To reproduce it, place the supplied all_window_transfers.csv next to template.html and build.py, then run python3 build.py. The interface and charts are designed for this exact snapshot. Run node test.cjs to exercise the JavaScript with mock DOM elements. No network required.

The published sample uses January native transfers and December native transfers to 0xfed4…3408. The wider search includes ERC-20 logs and additional recipients. Potential spam and tracked senders are excluded by build.py. Matches do not establish attribution.

## Privacy and reproducibility

The browser compares SHA-256 hashes of public EVM addresses to an embedded lookup table. This is a local lookup, and SHA-256 does not make public address data anonymous. The page has no external script dependencies or analytics. Its Content Security Policy prohibits network connections and form submissions. GitHub Pages serves the initial page; optional source and profile links open only when clicked.

The snapshot is incomplete and is not updated live. A match needs transaction-level verification, particularly for unverified ERC-20 events. A missing match does not establish that a private key is safe. The 34,690 count represents unique sender addresses, not confirmed victims.

CSV SHA-256: `95a96d9b070b233731f311256ab31d4921c36c8c300b00228af392644d4cf26f`

The social-preview.png file is used by social platforms. It illustrates the original 13,948-address December native-transfer sample, including 5,327 shared addresses. The wider lookup contains 34,690 addresses across both periods.
