function B(x, y) {
  this.x = x;
  this.y = y;
  return this;
}

function C() {
}

function test_load() {
  var a = new B(1, 2);
  return a.x + a.x + a.x + a.x;
}


function test_load_from_different_contexts() {
  var r = 1;
  this.f = function() {
    var fr = r;
    this.g = function(flag) {
      var gr;
      if (flag) {
        gr = r;
      } else {
        gr = r;
      }
      return gr + r + fr;
    };
  };
  this.f();
  return this.g(true);
}


function test_store_load() {
  var a = new B(1, 2);
  a.x = 4;
  var f = a.x;
  a.x = 5;
  var g = a.x;
  a.x = 6;
  var h = a.x;
  a.x = 7;
  return f + g + h + a.x;
}

function test_nonaliasing_store1() {
  var a = new B(2, 3), b = new B(3, 4);
  b.x = 4;
  var f = a.x;
  b.x = 5;
  var g = a.x;
  b.x = 6;
  var h = a.x;
  b.x = 7;
  return f + g + h + a.x;
}

function test_transitioning_store1() {
  var a = new B(2, 3);
  var f = a.x, g = a.y;
  var b = new B(3, 4);
  return a.x + a.y;
}

function test_transitioning_store2() {
  var b = new C();
  var a = new B(-1, 5);
  var f = a.x, g = a.y;
  b.x = 9;
  b.y = 11;
  return a.x + a.y;
}

var false_v = false;
function test_transitioning_store3() {
  var o = new C();
  var v = o;
  if (false_v) v = 0;
  v.x = 20;
  return o.x;
}

function killall() {
  try { } catch(e) { }
}

__native_NeverOptimizeFunction(killall);

function test_store_load_kill() {
  var a = new B(1, 2);
  a.x = 4;
  var f = a.x;
  a.x = 5;
  var g = a.x;
  killall();
  a.x = 6;
  var h = a.x;
  a.x = 7;
  return f + g + h + a.x;
}

function test_store_store() {
  var a = new B(6, 7);
  a.x = 7;
  a.x = 7;
  a.x = 7;
  a.x = 7;
  return a.x;
}

function test(x, f) {
  __native_PrepareFunctionForOptimization(f);
  assertEquals(x, f());
  assertEquals(x, f());
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(x, f());
}

test(4, test_load);
test(3, new test_load_from_different_contexts().g);
test(22, test_store_load);
test(8, test_nonaliasing_store1);
test(5, test_transitioning_store1);
test(4, test_transitioning_store2);
test(20, test_transitioning_store3);
test(22, test_store_load_kill);
test(7, test_store_store);
