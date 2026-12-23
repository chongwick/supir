function get(foo) { return foo; }  // Used to generate dynamic values.

// This code exists to eliminate the learning influence of AllocationSites
// on the following tests.
function make_array_string(literal) {
  this.__sequence = this.__sequence + 1;
  return "/* " + this.__sequence + " */  " + literal;
}
function make_array(literal) {
  return eval(make_array_string(literal));
}

var __sequence = 0;
function array_natives_test() {

  // Ensure small array literals start in specific element kind mode.
  assertTrue(__native_HasSmiElements([]));
  assertTrue(__native_HasSmiElements([1]));
  assertTrue(__native_HasSmiElements([1,2]));
  assertTrue(__native_HasDoubleElements([1.1]));
  assertTrue(__native_HasDoubleElements([1.1,2]));

  // Push
  var a0 = make_array("[1, 2, 3]");
  assertTrue(__native_HasSmiElements(a0));
  assertEquals(4, a0.push(4));
  assertTrue(__native_HasSmiElements(a0));
  assertEquals(5, a0.push(1.3));
  assertTrue(__native_HasDoubleElements(a0));
  assertEquals(6, a0.push(1.5));
  assertTrue(__native_HasDoubleElements(a0));
  assertEquals(7, a0.push({}));
  assertTrue(__native_HasObjectElements(a0));
  assertEquals(8, a0.push({}));
  assertTrue(__native_HasObjectElements(a0));
  assertEquals([1,2,3,4,1.3,1.5,{},{}], a0);

  // Concat
  var a1;
  a1 = [1,2,3].concat([]);
  //assertTrue(%HasSmiElements(a1));
  assertEquals([1,2,3], a1);
  a1 = [1,2,3].concat([4,5,6]);
  assertTrue(__native_HasSmiElements(a1));
  assertEquals([1,2,3,4,5,6], a1);
  a1 = [1,2,3].concat([4,5,6], [7,8,9]);
  assertTrue(__native_HasSmiElements(a1));
  assertEquals([1,2,3,4,5,6,7,8,9], a1);
  a1 = [1.1,2,3].concat([]);
  assertTrue(__native_HasDoubleElements(a1));
  assertEquals([1.1,2,3], a1);
  a1 = [1,2,3].concat([1.1, 2]);
  assertTrue(__native_HasDoubleElements(a1));
  assertEquals([1,2,3,1.1,2], a1);
  a1 = [1.1,2,3].concat([1, 2]);
  assertTrue(__native_HasDoubleElements(a1));
  assertEquals([1.1,2,3,1,2], a1);
  a1 = [1.1,2,3].concat([1.2, 2]);
  assertTrue(__native_HasDoubleElements(a1));
  assertEquals([1.1,2,3,1.2,2], a1);

  a1 = [1,2,3].concat([{}]);
  assertTrue(__native_HasObjectElements(a1));
  assertEquals([1,2,3,{}], a1);
  a1 = [1.1,2,3].concat([{}]);
  assertTrue(__native_HasObjectElements(a1));
  assertEquals([1.1,2,3,{}], a1);
  a1 = [{}].concat([1,2,3]);
  assertTrue(__native_HasObjectElements(a1));
  assertEquals([{},1,2,3], a1);
  a1 = [{}].concat([1.1,2,3]);
  assertTrue(__native_HasObjectElements(a1));
  assertEquals([{},1.1,2,3], a1);

  // Slice
  var a2 = make_array("[1,2,3]");
  assertTrue(__native_HasSmiElements(a2.slice()));
  assertTrue(__native_HasSmiElements(a2.slice(1)));
  assertTrue(__native_HasSmiElements(a2.slice(1, 2)));
  assertEquals([1,2,3], a2.slice());
  assertEquals([2,3], a2.slice(1));
  assertEquals([2], a2.slice(1,2));
  a2 = make_array("[1.1,2,3]");
  assertTrue(__native_HasDoubleElements(a2.slice()));
  assertTrue(__native_HasDoubleElements(a2.slice(1)) ||
             __native_HasSmiElements(a2.slice(1)));
  assertTrue(__native_HasDoubleElements(a2.slice(1, 2)) ||
            __native_HasSmiElements(a2.slice(1, 2)));
  assertEquals([1.1,2,3], a2.slice());
  assertEquals([2,3], a2.slice(1));
  assertEquals([2], a2.slice(1,2));
  a2 = make_array("[{},2,3]");
  assertTrue(__native_HasObjectElements(a2.slice()));
  assertTrue(__native_HasObjectElements(a2.slice(1)) ||
             __native_HasSmiElements(a2.slice(1)));
  assertTrue(__native_HasObjectElements(a2.slice(1, 2)) ||
             __native_HasSmiElements(a2.slice(1, 2)));
  assertEquals([{},2,3], a2.slice());
  assertEquals([2,3], a2.slice(1));
  assertEquals([2], a2.slice(1,2));

  // Splice
  var a3 = make_array("[1,2,3]");
  var a3r;
  a3r = a3.splice(0, 0);
  assertTrue(__native_HasSmiElements(a3r));
  assertTrue(__native_HasSmiElements(a3));
  assertEquals([], a3r);
  assertEquals([1, 2, 3], a3);
  a3 = make_array("[1,2,3]");
  a3r = a3.splice(0, 1);
  assertTrue(__native_HasSmiElements(a3r));
  assertTrue(__native_HasSmiElements(a3));
  assertEquals([1], a3r);
  assertEquals([2, 3], a3);
  a3 = make_array("[1,2,3]");
  a3r = a3.splice(0, 0, 2);
  assertTrue(__native_HasSmiElements(a3r));
  assertTrue(__native_HasSmiElements(a3));
  assertEquals([], a3r);
  assertEquals([2, 1, 2, 3], a3);
  a3 = make_array("[1,2,3]");
  a3r = a3.splice(0, 1, 2);
  assertTrue(__native_HasSmiElements(a3r));
  assertTrue(__native_HasSmiElements(a3));
  assertEquals([1], a3r);
  assertEquals([2, 2, 3], a3);
  a3 = make_array("[1.1,2,3]");
  a3r = a3.splice(0, 0);
  assertTrue(__native_HasDoubleElements(a3r));
  assertTrue(__native_HasDoubleElements(a3));
  assertEquals([], a3r);
  assertEquals([1.1, 2, 3], a3);
  a3 = make_array("[1.1, 2, 3]");
  a3r = a3.splice(0, 1);
  assertTrue(__native_HasDoubleElements(a3r));
  assertTrue(__native_HasDoubleElements(a3));
  assertEquals([1.1], a3r);
  assertEquals([2, 3], a3);
  a3 = make_array("[1.1, 2, 3]");
  a3r = a3.splice(0, 0, 2);
  assertTrue(__native_HasDoubleElements(a3r));
  assertTrue(__native_HasDoubleElements(a3));
  assertEquals([], a3r);
  assertEquals([2, 1.1, 2, 3], a3);
  a3 = make_array("[1.1, 2, 3]");
  assertTrue(__native_HasDoubleElements(a3));
  a3r = a3.splice(0, 1, 2);
  assertTrue(__native_HasDoubleElements(a3r));
  assertTrue(__native_HasDoubleElements(a3));
  assertEquals([1.1], a3r);
  assertEquals([2, 2, 3], a3);
  a3 = make_array("[1.1,2,3]");
  a3r = a3.splice(0, 0, 2.1);
  assertTrue(__native_HasDoubleElements(a3r));
  assertTrue(__native_HasDoubleElements(a3));
  assertEquals([], a3r);
  assertEquals([2.1, 1.1, 2, 3], a3);
  a3 = make_array("[1.1,2,3]");
  a3r = a3.splice(0, 1, 2.2);
  assertTrue(__native_HasDoubleElements(a3r));
  assertTrue(__native_HasDoubleElements(a3));
  assertEquals([1.1], a3r);
  assertEquals([2.2, 2, 3], a3);
  a3 = make_array("[1,2,3]");
  a3r = a3.splice(0, 0, 2.1);
  assertTrue(__native_HasDoubleElements(a3r));
  assertTrue(__native_HasDoubleElements(a3));
  assertEquals([], a3r);
  assertEquals([2.1, 1, 2, 3], a3);
  a3 = make_array("[1,2,3]");
  a3r = a3.splice(0, 1, 2.2);
  assertTrue(__native_HasDoubleElements(a3r));
  assertTrue(__native_HasDoubleElements(a3));
  assertEquals([1], a3r);
  assertEquals([2.2, 2, 3], a3);
  a3 = make_array("[{},2,3]");
  a3r = a3.splice(0, 0);
  assertTrue(__native_HasObjectElements(a3r));
  assertTrue(__native_HasObjectElements(a3));
  assertEquals([], a3r);
  assertEquals([{}, 2, 3], a3);
  a3 = make_array("[1,2,{}]");
  a3r = a3.splice(0, 1);
  assertTrue(__native_HasObjectElements(a3r));
  assertTrue(__native_HasObjectElements(a3));
  assertEquals([1], a3r);
  assertEquals([2, {}], a3);
  a3 = make_array("[1,2,3]");
  a3r = a3.splice(0, 0, {});
  assertTrue(__native_HasObjectElements(a3r));
  assertTrue(__native_HasObjectElements(a3));
  assertEquals([], a3r);
  assertEquals([{}, 1, 2, 3], a3);
  a3 = make_array("[1,2,3]");
  a3r = a3.splice(0, 1, {});
  assertTrue(__native_HasObjectElements(a3r));
  assertTrue(__native_HasObjectElements(a3));
  assertEquals([1], a3r);
  assertEquals([{}, 2, 3], a3);
  a3 = make_array("[1.1,2,3]");
  a3r = a3.splice(0, 0, {});
  assertTrue(__native_HasObjectElements(a3r));
  assertTrue(__native_HasObjectElements(a3));
  assertEquals([], a3r);
  assertEquals([{}, 1.1, 2, 3], a3);
  a3 = make_array("[1.1,2,3]");
  a3r = a3.splice(0, 1, {});
  assertTrue(__native_HasObjectElements(a3r));
  assertTrue(__native_HasObjectElements(a3));
  assertEquals([1.1], a3r);
  assertEquals([{}, 2, 3], a3);
  a3 = make_array("[1.1, 2.2, 3.3]");
  a3r = a3.splice(2, 1);
  assertTrue(__native_HasDoubleElements(a3r));
  assertTrue(__native_HasDoubleElements(a3));
  assertEquals([3.3], a3r);
  //assertTrue(%HasDoubleElements(a3r));
  assertEquals([1.1, 2.2], a3);
  //assertTrue(%HasDoubleElements(a3r));
  a3r = a3.splice(1, 1, 4.4, 5.5);
  //assertTrue(%HasDoubleElements(a3r));
  //assertTrue(%HasDoubleElements(a3));
  assertEquals([2.2], a3r);
  assertEquals([1.1, 4.4, 5.5], a3);

  // Pop
  var a4 = make_array("[1,2,3]");
  assertEquals(3, a4.pop());
  assertEquals([1,2], a4);
  //assertTrue(%HasSmiElements(a4));
  a4 = make_array("[1.1,2,3]");
  assertEquals(3, a4.pop());
  assertEquals([1.1,2], a4);
  //assertTrue(%HasDoubleElements(a4));
  a4 = make_array("[{},2,3]");
  assertEquals(3, a4.pop());
  assertEquals([{},2], a4);
  //assertTrue(%HasObjectElements(a4));

  // Shift
  var a4 = make_array("[1,2,3]");
  assertEquals(1, a4.shift());
  assertEquals([2,3], a4);
  //assertTrue(%HasSmiElements(a4));
  a4 = make_array("[1.1,2,3]");
  assertEquals(1.1, a4.shift());
  assertEquals([2,3], a4);
  //assertTrue(%HasDoubleElements(a4));
  a4 = make_array("[{},2,3]");
  assertEquals({}, a4.shift());
  assertEquals([2,3], a4);
  //assertTrue(%HasObjectElements(a4));

  // Unshift
  var a4 = make_array("[1,2,3]");
  assertEquals(4, a4.unshift(1));
  assertTrue(__native_HasSmiElements(a4));
  assertEquals([1,1,2,3], a4);
  a4 = make_array("[1,2,3]");
  assertEquals(4, a4.unshift(1.1));
  assertTrue(__native_HasDoubleElements(a4));
  assertEquals([1.1,1,2,3], a4);
  a4 = make_array("[1.1,2,3]");
  assertEquals(4, a4.unshift(1));
  assertTrue(__native_HasDoubleElements(a4));
  assertEquals([1,1.1,2,3], a4);
  a4 = make_array("[{},2,3]");
  assertEquals(4, a4.unshift(1));
  assertTrue(__native_HasObjectElements(a4));
  assertEquals([1,{},2,3], a4);
  a4 = make_array("[{},2,3]");
  assertEquals(4, a4.unshift(1.1));
  assertTrue(__native_HasObjectElements(a4));
  assertEquals([1.1,{},2,3], a4);
}

__native_PrepareFunctionForOptimization(array_natives_test);
for (var i = 0; i < 3; i++) {
  array_natives_test();
}
__native_OptimizeFunctionOnNextCall(array_natives_test);
array_natives_test();
