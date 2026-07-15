import tf from '@tensorflow/tfjs';
import fs from 'fs';
import UPNG from 'upng-js';

const image_path = "../man_rgb.png"
const raw_file_data = fs.readFileSync(image_path)

const png_data = UPNG.decode(raw_file_data);
var rgb_data = UPNG.toRGBA8(png_data)[0]

const height = png_data.height
const width = png_data.width
const shape = [height, width, 4]
const typedArray = new Uint8Array(rgb_data);

let img_tensor = tf.tensor3d(typedArray, shape);
img_tensor = img_tensor.div(255)
const exponents = tf.tensor1d([7 / 5, 1.0, 8 / 5, 1]);
const result_img_tensor = tf.pow(img_tensor, exponents).mul(255).cast('int32');

const pixel_data = await result_img_tensor.data()
const uint8_pixel_data = new Uint8Array(pixel_data.length)
uint8_pixel_data.set(pixel_data)

const result_png_data = UPNG.encode([uint8_pixel_data.buffer], width, height, 0)
const output_path = "./matrix_man.png"
const buffer = Buffer.from(result_png_data)
fs.writeFileSync(output_path, buffer)