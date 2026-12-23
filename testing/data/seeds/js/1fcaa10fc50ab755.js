function Node() {
  this.a = 1;
  this.a = 2;
  this.a = 3;
}

var n1 = new Node();
assertEquals(3, n1.a);

var n2 = new Node();
assertEquals(3, n2.a);
