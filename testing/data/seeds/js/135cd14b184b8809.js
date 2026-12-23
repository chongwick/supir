var foo = 'foo';
var bar = 'bar';

var a;
var b;
var c;
var d;

function baz() { return 'baz'; }

function test(arg) {
  // All add operations are constant folded by native context
  // specialization / inlining.
  a = '"' + foo + '-' + bar + '"';
  b = '"' + foo + '-' + baz() + '"';

  // Reduce down to a JSAdd of folded constant + arg.
  c = foo + bar + arg;

  // Reduces to two JSAdds with other arguments constant folded.
  d = '"' + foo + arg + bar + '"';
}

__native_PrepareFunctionForOptimization(test);
test('boo');
__native_OptimizeFunctionOnNextCall(test);
test('baa');

assertEquals('"foo-bar"', a);
assertEquals('"foo-baz"', b);
assertEquals('foobarbaa', c);
assertEquals('"foobaabar"', d);
