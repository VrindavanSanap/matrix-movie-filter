import tf from '@tensorflow/tfjs';
import fs from 'fs';
import { arrayBuffer } from 'stream/consumers';
import UPNG from 'upng-js';

const image_path = "../man_rgb.png"
const raw_file_data = fs.readFileSync(image_path)

const png_data = UPNG.decode(raw_file_data);
var rgb_data = UPNG.toRGBA8(png_data)[0]

const height = png_data.height
const width = png_data.width
const shape = [height, width, 4]
const typedArray = new Uint8Array(rgb_data);
let tensor = tf.tensor3d(typedArray, shape);

// remove the alpha channel
// tensor = tensor.slice([0,0,0], [-1, -1, 3])
tensor[:,:, 1]assign_add(10);
tensor.print()

