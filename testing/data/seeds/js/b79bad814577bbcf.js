function Test() {
  this.result = 0;
  this.x = 0;
  this.y = 0;
  this.z = 0;
}
var a = 1;
var b = 2;
var c = 4;
var d = 8;

// Test operations expected to stay on the fast path.  Enumerate all binary
// trees with <= 4 leaves.
Test.prototype.test0 = function () {
  this.result = a | b;
};

Test.prototype.test1 = function() {
  this.result = (a | b) | c;
};

Test.prototype.test2 = function() {
  this.result = a | (b | c);
};

Test.prototype.test3 = function() {
  this.result = ((a | b) | c) | d;
};

Test.prototype.test4 = function() {
  this.result = (a | (b | c)) | d;
};

Test.prototype.test5 = function() {
  this.result = (a | b) | (c | d);
};

Test.prototype.test6 = function() {
  this.result = a | ((b | c) | d);
};

Test.prototype.test7 = function() {
  this.result = a | (b | (c | d));
};

// These tests should fail if we bailed out to the beginning of the full
// code.
Test.prototype.test8 = function () {
  // If this.x = 1 and a = 1.1:
  this.y = this.x | b;  // Should be (1 | 2) == 3.
  this.x = c;           // Should be 4.
  this.z = this.x | a;  // Should be (4 | 1.1) == 5.
};

Test.prototype.test9 = function() {
  // If this.x = 2 and a = 1.1:
  this.z =              // (14 | 1.1) == 15
      (this.x =         // (6 | 8) == 14
           (this.y =    // (2 | 4) == 6
                this.x  // 2
                | c)    // 4
            | d)        // 8
       | a;             // 1.1
}

Test.prototype.test10 = function() {
  this.z = (a >> b) | (c >> c);
}

Test.prototype.test11 = function(x) {
  this.z = x >> x;
}

var t = new Test();

t.test0();
assertEquals(3, t.result);

t.test1();
assertEquals(7, t.result);
t.test2();
assertEquals(7, t.result);

t.test3();
assertEquals(15, t.result);
t.test4();
assertEquals(15, t.result);
t.test5();
assertEquals(15, t.result);
t.test6();
assertEquals(15, t.result);
t.test7();
assertEquals(15, t.result);

a = 1.1;
t.x = 1;
t.test8();
assertEquals(4, t.x);
assertEquals(3, t.y);
assertEquals(5, t.z);

t.x = 2;
t.test9();
assertEquals(14, t.x);
assertEquals(6, t.y);
assertEquals(15, t.z);

a = "2";
t.test11(a);
assertEquals(0, t.z);

a = 4;
b = "1";
c = 2;
t.test10();
assertEquals(2, t.z);
