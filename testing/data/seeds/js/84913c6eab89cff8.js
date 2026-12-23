function test() {
  return eval('var x = 100; { function z() {z}; x }')
}

test();
