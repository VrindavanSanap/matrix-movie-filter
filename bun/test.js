import * as tf from '@tensorflow/tfjs';

// Construct a 3x3 matrix
const matrix = tf.tensor2d([
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
]);

// Extract a 2x2 sub-matrix starting at row 1, column 0
// Rows: index 1 to 2; Columns: index 0 to 1
const slice1 = matrix.slice([0, 0] ,[3,2]);
slice1.print();
// Output:
// [[4, 5],
//  [7, 8]]
