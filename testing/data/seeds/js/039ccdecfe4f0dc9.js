class C1 {
  #𖥸 = 42;
  m() { return this.#𖥸; }
}

assertEquals((new C1).m(), 42);

class C2 {
  #𖥸() { return 42; }
  m() { return this.#𖥸(); }
}

assertEquals((new C2).m(), 42);
