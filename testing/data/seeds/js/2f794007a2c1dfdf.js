function create() {
  const obj = {};
  for(var i = 0; i < 700000; ++i) {
    obj['prop' + i] = 0;
  }
  obj['ref'] = 3;
  assertEquals(3, obj['ref']);
  return obj;
}

const obj = create();
assertEquals(3, obj['ref']);
