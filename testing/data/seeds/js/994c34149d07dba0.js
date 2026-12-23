function bar() {}

// Make sure there is a transition on adding "bar" inobject property.
var b = new bar();
b.bar = "bar";

function test(a) {
  var b = new Array(10);
  for (var i = 0; i < 10; i++) {
    b[i] = new bar();
  }

  for (var i = 0; i < 10; i++) {
    b[i].bar = a.foo;
  }
}

__native_PrepareFunctionForOptimization(test);

// Create an object with fast backing store properties.
var a = {};
a.p1 = "";
a.p2 = "";
a.p3 = "";
a.p4 = "";
a.p5 = "";
a.p6 = "";
a.p7 = "";
a.p8 = "";
a.p9 = "";
a.p10 = "";
a.p11 = "";
a.foo = "foo";
for (var i = 0; i < 5; i++) {
 test(a);
}
__native_OptimizeFunctionOnNextCall(test);
test(a);

test("");
