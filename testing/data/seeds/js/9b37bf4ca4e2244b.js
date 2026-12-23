function fun() {
  ev\u0061l('var z = 3;');
  return z;
}

assertEquals(3, fun());
