var a = [0, 0, 0, 1];
var b = [0, 0, 0, "one"];
var c = [0, 0, 0, 1];
c.foo = "baz";

function foo(array) {
  array.foo = "bar";
}

assertTrue(__native_HasSmiElements(a));
assertTrue(__native_HasObjectElements(b));

foo(a);
foo(b);

assertTrue(__native_HasSmiElements(a));
assertTrue(__native_HasObjectElements(b));
