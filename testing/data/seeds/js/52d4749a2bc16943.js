z = 2;
z += 4;

assertEquals(z, 6);

a = new Array(10);

a[2] += 7;
a[2] = 15;
a[2] += 2;

assertEquals(17, a[2]);

b = new Object();
b.foo = 5;
b.foo += 12;

assertEquals(17, b.foo);

// Test compound assignments in an anonymous function with local variables.
(function () {
  var z = 2;
  z += 4;

  assertEquals(z, 6);

  var a = new Array(10);

  a[2] += 7;
  a[2] = 15;
  a[2] += 2;

  assertEquals(17, a[2]);

  var b = new Object();
  b.foo = 5;
  b.foo += 12;

  assertEquals(17, b.foo);
})();

// Test compound assignments in an anonymous function with global variables.
(function () {
  z = 2;
  z += 4;

  assertEquals(z, 6);

  a = new Array(10);

  a[2] += 7;
  a[2] = 15;
  a[2] += 2;

  assertEquals(17, a[2]);

  b = new Object();
  b.foo = 5;
  b.foo += 12;

  assertEquals(17, b.foo);
})();

// Test compound assignments in a named function with local variables.
function foo() {
  var z = 3;
  z += 4;

  assertEquals(z, 7);

  var a = new Array(10);

  a[2] += 7;
  a[2] = 15;
  a[2] += 2;

  assertEquals(17, a[2]);

  var b = new Object();
  b.foo = 5;
  b.foo += 12;

  assertEquals(17, b.foo);
}

foo();

// Test compound assignments in a named function with global variables.
function bar() {
  z = 2;
  z += 5;

  assertEquals(z, 7);

  a = new Array(10);

  a[2] += 7;
  a[2] = 15;
  a[2] += 2;

  assertEquals(17, a[2]);

  b = new Object();
  b.foo = 5;
  b.foo += 12;

  assertEquals(17, b.foo);
}

bar();

// Entire series of tests repeated, in loops.
// -------------------------------------------
// Tests for compound assignments in a loop at the top level

for (i = 0; i < 5; ++i) {
  z = 2;
  z += 4;

  assertEquals(z, 6);

  a = new Array(10);

  a[2] += 7;
  a[2] = 15;
  a[2] += 2;

  assertEquals(17, a[2]);

  b = new Object();
  b.foo = 5;
  b.foo += 12;

  assertEquals(17, b.foo);
}

// Test compound assignments in an anonymous function with local variables.
(function () {
  for (var i = 0; i < 5; ++i) {
    var z = 2;
    z += 4;

    assertEquals(z, 6);

    var a = new Array(10);

    a[2] += 7;
    a[2] = 15;
    a[2] += 2;

    assertEquals(17, a[2]);

    var b = new Object();
    b.foo = 5;
    b.foo += 12;

    assertEquals(17, b.foo);
  }
})();

// Test compound assignments in an anonymous function with global variables.
(function () {
  for (i = 0; i < 5; ++i) {
    z = 2;
    z += 4;

    assertEquals(z, 6);

    a = new Array(10);

    a[2] += 7;
    a[2] = 15;
    a[2] += 2;

    assertEquals(17, a[2]);

    b = new Object();
    b.foo = 5;
    b.foo += 12;

    assertEquals(17, b.foo);
  }
})();

// Test compound assignments in a named function with local variables.
function foo_loop() {
  for (i = 0; i < 5; ++i) {
    var z = 3;
    z += 4;

    assertEquals(z, 7);

    var a = new Array(10);

    a[2] += 7;
    a[2] = 15;
    a[2] += 2;

    assertEquals(17, a[2]);

    var b = new Object();
    b.foo = 5;
    b.foo += 12;

    assertEquals(17, b.foo);
  }
}

foo_loop();

// Test compound assignments in a named function with global variables.
function bar_loop() {
  for (i = 0; i < 5; ++i) {
    z = 2;
    z += 5;

    assertEquals(z, 7);

    a = new Array(10);

    a[2] += 7;
    a[2] = 15;
    a[2] += 2;

    assertEquals(17, a[2]);

    b = new Object();
    b.foo = 5;
    b.foo += 12;

    assertEquals(17, b.foo);
  }
}

bar_loop();


// Test assignment in test context.
function test_assign(x, y) { if (x = y) return x; }

assertEquals(42, test_assign(0, 42));

assertEquals("undefined", typeof test_assign(42, 0));

// Test for assignment using a keyed store ic:
function store_i_in_element_i_of_object_i() {
  var i = new Object();
  i[i] = i;
}

// Run three times to exercise caches.
store_i_in_element_i_of_object_i();
store_i_in_element_i_of_object_i();
store_i_in_element_i_of_object_i();
