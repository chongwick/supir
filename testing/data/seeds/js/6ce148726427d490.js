const arr = [undefined, -4294967297];
// For the starting index, pass something that is neither undefined nor a Smi
// in order to go to runtime. Here we pass a NaN.
assertTrue(arr.includes(undefined, +arr));
