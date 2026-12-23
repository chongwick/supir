var g = 0;
g++;
var f32 = new Float32Array();
function foo() {
  f32[0 >> 2] = g;
}
foo();
