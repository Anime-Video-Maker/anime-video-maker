# anime-video-maker

Prepare an illustration for [Anime Video Maker](https://animevideomaker.ai/) or a Canvas-based video editor. Check image metadata before upload and calculate an exact crop around a character's face for landscape, square or vertical video.

This small JavaScript library runs locally, with no dependencies, network calls or API key. It calculates rectangles and validates metadata. Video generation happens separately in the [online studio](https://animevideomaker.ai/#studio).

## Install

```sh
npm install anime-video-maker
```

## Frame a portrait without losing the subject

Suppose a 1920 × 1080 drawing places the main character three quarters of the way across the frame. A center crop would cut them out. Set the focal point to the character's position.

```js
import { planCrop, checkFrame } from 'anime-video-maker';

const crop = planCrop({
  width: 1920, height: 1080, ratio: '9:16', focusX: 0.75
});
// { x: 1139, y: 4, width: 603, height: 1072 }
```

For CommonJS, use `const { planCrop, checkFrame } = require('anime-video-maker')`.

Pass the rectangle to Canvas. Here, `image` is a decoded HTMLImageElement and `canvas` is an HTMLCanvasElement.

```js
const { x, y, width, height } = crop;
canvas.width = width;
canvas.height = height;
canvas.getContext('2d').drawImage(image, x, y, width, height, 0, 0, width, height);
canvas.toBlob(blob => {
  if (!blob) throw new Error('Image encoding failed');
  console.log(checkFrame({ width, height, size: blob.size, type: blob.type }));
}, 'image/png');
```

### planCrop({ width, height, ratio, focusX, focusY })

Returns the largest integer-pixel rectangle that fits the source at exactly the chosen ratio. Coordinates start at the top left. Focal coordinates range from 0 to 1 and default to 0.5. Near an edge, the crop stays within the source. No upscaling or face detection occurs.

Supported ratios are `16:9`, `9:16`, `1:1`, `21:9`, `4:3` and `3:4`. Invalid dimensions, ratios, focal coordinates or an image too small for one ratio unit throw a RangeError. A valid crop can still be too small to upload.

### checkFrame({ width, height, type, size })

Use positive integer dimensions in pixels, a MIME type and the actual encoded byte count. For example, a 1280 × 720 JPEG of 240,000 bytes returns `{ ok: true, issues: [] }`. The result reports all applicable issue codes.

| Issue | Requirement |
| --- | --- |
| `format` | image/jpeg, image/png or image/webp |
| `empty` | Nonempty file |
| `file-size` | At most 10 MiB |
| `dimensions` | Both dimensions at least 300 px |
| `aspect-ratio` | Width divided by height between 0.4 and 2.5 inclusive |
| `pixel-count` | At most 46,000,000 pixels |

Missing or malformed metadata throws. This check does not decode image bytes or guarantee server acceptance. Check again after cropping or re-encoding.

## Development

Run `npm test` in this directory with Node.js 18 or newer. The package ships JavaScript and TypeScript declarations. No build step is needed.

## License

MIT for this utility.
