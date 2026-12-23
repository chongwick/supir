class C {
  static {
    const evil = eval.bind();
    assertThrows(() => { evil("C = 0"); });
  }
}
