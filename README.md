# Rightway Matriculation School website, version 5

Nine pages, plus privacy and "page not found". Plain HTML, CSS and JavaScript; no framework.

## Run it
From `D:\RW`:

    node .claude/skills/scroll-craft/scripts/serve.mjs --root v5 --port 4900

Then open http://localhost:4900/. Useful endings for an address: `?lang=ta` (Tamil), `?no3d=1` (no 3D), `?intro=1` (replay the Home opening).

## Change a fact
Every school fact is in `school.json`. Edit it, then run `node lab/build.mjs` from `v5`.

- `null` shows a "To be confirmed" label on the site.
- `{ "value": "...", "provisional": true }` shows the value with a "Provisional" label. Remove the wrapper once the school confirms it.

Page text is in `src/pages/`; the header and footer are in `src/layout.html`. Never edit the `.html` files directly in `v5/`: the build overwrites them. Tamil sits beside the English in `data-ta="..."`.

## Connect the enquiry form
There is no server yet. The form opens WhatsApp with the message filled in, and never claims that an enquiry was received.
To use a server, set `enquiryEndpoint` in `school.json` to an https address and rebuild. It receives a JSON POST; any 2xx answer counts as received.

## Add the real 3D campus tour
The page is a marked placeholder. `assets/js/campus-tour.js` explains how to plug in the finished tour.

## Test it
With the server running, from `v5`:

    node lab/e2e.cjs                 # every page; add --only pages,links,calm,no3d,keys,tamil,forms for part of it
    node lab/header.cjs              # header fits at 15 widths, English and Tamil
    node lab/admissions.test.cjs     # enquiry form
    node lab/album.test.cjs          # album filters and viewer

`node lab/shot.cjs <page>` takes screenshots. `CONTRACT.md` holds the rules for anyone building on this.

## Before going live
- Fill in or remove everything marked "To be confirmed" or "Provisional".
- Have a native writer check the Tamil, and an Arabic teacher check the verse and Arabic words on Islamic Education.
- Have the privacy page reviewed by a lawyer, and keep a written record of consent for the children shown.
- Tell the web host to use `404.html` for missing pages.
- Upload everything except `lab/`, `src/`, `school.json`, `CONTRACT.md` and this file.
