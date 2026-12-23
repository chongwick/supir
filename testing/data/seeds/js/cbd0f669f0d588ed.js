function e(a) {
  assertEquals(9, a.length);
  assertEquals("arguments", a);
};

e("arguments");


function f(arguments) {
  assertEquals(9, arguments.length);
  assertEquals("arguments", arguments);
};

f("arguments");


function g(x) {
  var arguments;
  assertEquals("arguments", x);
  assertEquals(1, arguments.length);
  assertEquals("[object Arguments]", '' + arguments);
};

g("arguments");


function h(x) {
  assertEquals("arguments", x);
  assertEquals(1, arguments.length);
  assertEquals("[object Arguments]", '' + arguments);
  var arguments = "foobar";
  assertEquals("arguments", x);
  assertEquals(6, arguments.length);
  assertEquals("foobar", '' + arguments);
};

h("arguments");
