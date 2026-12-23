"use strict";

function nest(body, name, depth) {
  var header = "";
  for (var i = 0; i < depth; i++) {
    var x = "x" + (i + 1);
    header += "  for(var " + x + " = 0; " + x + " < 2; " + x + " = " + x + " + 1 | 0) {\n";
    body = body + "}"
  }

  // Replace function name
  var new_func = body.replace(new RegExp("function " + name + "\\(\\) {"),
                  "function " + name + "_" + x + "() {\n" + header);

  // Replace PrepareForOptimize
  return new_func.replace(new RegExp("%PrepareFunctionForOptimization\\(" + name + "\\);"),
                  "__native_PrepareFunctionForOptimization(" + name + "_" + x + ");");
}

function test(expected, func, depth) {
  __native_PrepareFunctionForOptimization(func);
  assertEquals(expected, func());
  __native_PrepareFunctionForOptimization(func);
  assertEquals(expected, func());
  __native_PrepareFunctionForOptimization(func);
  assertEquals(expected, func());

  var orig = func.toString();
  var name = func.name;
  for (var depth = 1; depth < 4; depth++) {
    var body = nest(orig, name, depth);
    func = eval("(" + body + ")");

    __native_PrepareFunctionForOptimization(func);
    assertEquals(expected, func());
    __native_PrepareFunctionForOptimization(func);
    assertEquals(expected, func());
    __native_PrepareFunctionForOptimization(func);
    assertEquals(expected, func());
  }
}

function foo() {
  var result;
  {
    let sum = 0;
    for (var i = 0; i < 10; i++) {
      __native_OptimizeOsr();
      sum += i;
      __native_PrepareFunctionForOptimization(foo);
    }
    result = sum;
  }
  return result;
}
__native_PrepareFunctionForOptimization(foo);

test(45, foo);

function bar() {
  let sum = 0;
  for (var i = 0; i < 10; i++) {
    __native_OptimizeOsr();
    sum += i;
    __native_PrepareFunctionForOptimization(bar);
  }
  return sum;
}
__native_PrepareFunctionForOptimization(bar);

test(45, bar);

function bon() {
  {
    let sum = 0;
    for (var i = 0; i < 10; i++) {
      if (i == 5) __native_OptimizeOsr();
      sum += i;
    }
    return sum;
  }
}
__native_PrepareFunctionForOptimization(bon);

test(45, bon);

function row() {
  var i = 0;
  {
    let sum = 0;
    while (true) {
      if (i == 8) return sum;
      __native_OptimizeOsr();
      sum = i;
      i = i + 1 | 0;
      __native_PrepareFunctionForOptimization(row);
    }
  }
  return 11;
}
__native_PrepareFunctionForOptimization(row);

test(7, row);

function nub() {
  let i = 0;
  while (i < 2) {
    __native_OptimizeOsr();
    i++;
    __native_PrepareFunctionForOptimization(nub);
  }
  return i;
}
__native_PrepareFunctionForOptimization(nub);

test(2, nub);

function kub() {
  var result = 0;
  let i = 0;
  while (i < 2) {
    let x = i;
    __native_OptimizeOsr();
    i++;
    result = x;
    __native_PrepareFunctionForOptimization(kub);
  }
  return result;
}
__native_PrepareFunctionForOptimization(kub);

test(1, kub);
