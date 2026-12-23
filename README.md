# Keerthi Electronics · கீர்த்தி எலக்ட்ரானிக்ஸ்

**[Visit the live website](https://road-to-keerthi.woollyisle16384.chatgpt.site/) · [தமிழில் பார்க்க](https://road-to-keerthi.woollyisle16384.chatgpt.site/ta/)**

I built this bilingual website for my dad’s TV repair shop in Tirukazhukundram. I wanted customers to be able to show him what was wrong with their TV, even if they didn’t know the technical term.

[![A sunset on the opening LED TV in dark mode](keerthi-tv.jpg)](https://road-to-keerthi.woollyisle16384.chatgpt.site/)

## The road to the shop

Scroll from the TV into a 3D street and up to the shop entrance. Customers in a hurry can jump straight to directions, opening hours or a phone call.

![The 3D storefront with the shop name in Tamil and English](keerthi-street.jpg)

## Describe the problem by sight

Customers can compare lines, a dim picture, unusual colours and a blank screen, then share the closest match with the shop on WhatsApp.

![Light-mode TV fault selector showing four visual examples and contact options](keerthi-faults.jpg)


## Run locally

Use Python 3.11 or newer. From the repository root, run

```sh
python build.py
python audit.py
python -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000/) or [the Tamil version](http://localhost:8000/ta/). The generator builds 16 pages and copies the browser scripts, styles and shop photos into `dist/`. Edit the root files and run `python build.py` again to refresh the preview.

## Development

- `build.py` and `story.py` generate the bilingual pages and search metadata.
- `street.src.js` contains the Three.js scene. `story.js` ties the camera and TV transitions to scrolling.
- `app.js` draws the TV picture. `help.js` handles fault selection and the WhatsApp message.
- `metrics.js` uses a test ID in this repository. Local previews do not send production analytics.

The bundled `street.js` is included. To rebuild the scene and social preview after editing the source, use Node.js 22 or newer and run these commands after the initial Python build.

```sh
npm ci
node assets.cjs
node test-metrics.cjs
```

The asset build writes to `dist/`. To keep the new bundle and images across future Python builds, copy `dist/street.js`, `dist/icon.png` and `dist/share.png` back to the repository root.

For a separate deployment, replace the production URLs in `build.py` and `audit.py`, configure your own analytics settings and use your own verification file. See [the Three.js license](three-license.txt).
