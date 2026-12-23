{
  class MyArray extends Array {
    static get [Symbol.species]() {
      return Array;
    }
  }

  const wannabe = new MyArray();
  const flattened = wannabe.flat(Infinity);
  assertEquals(false, flattened instanceof MyArray);
  assertEquals(true, flattened instanceof Array);
}

{
  class MyArray extends Array {
    static get [Symbol.species]() {
      return this;
    }
  }

  const wannabe = new MyArray();
  const flattened = wannabe.flat(Infinity);
  assertEquals(true, flattened instanceof MyArray);
  assertEquals(true, flattened instanceof Array);
}
