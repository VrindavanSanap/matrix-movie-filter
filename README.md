# Matrix movie filter 

Recreates the iconic green color grade from *The Matrix* by applying a per-channel power (gamma) transform to an image.

## How it works

`bun/index.js` loads an RGB image, decodes it into a tensor, and raises each color channel to a different exponent:

- Red: `^1.4`
- Green: `^1.0`
- Blue: `^1.6`

This per-channel power/gamma technique for the Matrix look is based on [Iñigo Quilez's tweet](https://x.com/iquilezles/status/1440847977560494084).

Boosting red and blue while leaving green untouched pushes the image toward the desaturated green tint associated with the Matrix films, then re-encodes the result as a PNG.

## Before / After

| Original | Matrix-graded |
| --- | --- |
| ![Original image](man_rgb.png) | ![Matrix-graded image](bun/matrix_man.png) |

## Usage

```bash
cd bun
bun install
bun index.js
```

This reads `../man_rgb.png` and writes the graded output to `bun/matrix_man.png`.

## Project layout

- `bun/index.js` — TensorFlow.js implementation of the color transform
- `man_rgb.png` — source image
- `python/main.ipynb` — Python/notebook exploration of the same idea
