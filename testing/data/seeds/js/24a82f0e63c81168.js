function prefix(counter) {
  counter.calls++;
  return "user:";
}
__native_DisableEagerInlining(prefix);

function key(counter) {
  const result = prefix(counter) + "name";
  // Return the string so escape analysis can't elide the concatenation.
  __native_TurbofanStaticAssert(result.length === 9);
  return result;
}

const counter = {calls: 0};
__native_PrepareFunctionForOptimization(prefix);
__native_PrepareFunctionForOptimization(key);
assertEquals("user:name", key(counter));
__native_OptimizeFunctionOnNextCall(key);
assertEquals("user:name", key(counter));
assertOptimized(key);
assertEquals(2, counter.calls);

function longKey(counter) {
  // The literal is long enough for the builder to emit NewConsString.
  return prefix(counter) + "configuration";
}

__native_PrepareFunctionForOptimization(longKey);
assertEquals("user:configuration", longKey(counter));
__native_OptimizeFunctionOnNextCall(longKey);
const longResult = longKey(counter);
assertOptimized(longKey);
// Comparing the strings can flatten the result.
if (isTurboFanned(longKey)) assertTrue(__native_StringIsFlat(longResult));
assertEquals("user:configuration", longResult);

function empty() {
  return "";
}
__native_DisableEagerInlining(empty);

function chainedKey() {
  // The first concat folds to the "name" root after inlining empty().
  const result = "name" + empty() + "\u{1F600}";
  __native_TurbofanStaticAssert(result.length === 6);
  return result;
}

__native_PrepareFunctionForOptimization(empty);
__native_PrepareFunctionForOptimization(chainedKey);
assertEquals("name\u{1F600}", chainedKey());
__native_OptimizeFunctionOnNextCall(chainedKey);
assertEquals("name\u{1F600}", chainedKey());
assertOptimized(chainedKey);

function dynamicKey(counter, value) {
  const name = empty() + value + empty();
  __native_TurbofanStaticAssert(name.length === value.length);
  return prefix(counter) + name;
}

__native_PrepareFunctionForOptimization(dynamicKey);
assertEquals("user:a", dynamicKey(counter, "a"));
__native_OptimizeFunctionOnNextCall(dynamicKey);
assertEquals("user:bc", dynamicKey(counter, "bc"));
assertOptimized(dynamicKey);

function checkedKey(object, name) {
  // The keyed load records a constant alternative for name.
  const value = object[name];
  const label = name + ":";
  __native_TurbofanStaticAssert(label.length === 5);
  return label + value;
}

__native_PrepareFunctionForOptimization(checkedKey);
assertEquals("name:a", checkedKey({name: "a"}, "name"));
__native_OptimizeFunctionOnNextCall(checkedKey);
assertEquals("name:bc", checkedKey({name: "bc"}, "name"));
assertOptimized(checkedKey);
