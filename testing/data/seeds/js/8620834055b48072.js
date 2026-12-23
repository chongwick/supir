const radix = 3;

// Test toString conversion with a valid value.
__native_DoubleToStringWithRadix(12.34, radix);

// Test toString conversion with invalid/special values. These should not cause
// any memory corruption but may cause program termination, so we shuffle them.
let specialValues = [0.0, -0.0, NaN, Infinity, -Infinity];
shuffleArray(specialValues);

for (let value of specialValues) {
  __native_DoubleToStringWithRadix(value, radix);
}

// Finally, also check that invalid radix values don't cause memory corruption.
__native_DoubleToStringWithRadix(12.34, 0);
__native_DoubleToStringWithRadix(12.34, 1);
__native_DoubleToStringWithRadix(12.34, 2);
__native_DoubleToStringWithRadix(12.34, 50);
__native_DoubleToStringWithRadix(12.34, 100);

function shuffleArray(array) {
  for (let i = array.length - 1; i >= 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
