function makeObj(fun) {
  let o1 = { str: "A" };

  let o2 = { str: "BBBBBBBBBBBBBB" };
  o2.f = {};

  let arr = [o1,o2];
  return fun(arr);
}
const json = makeObj((a) => JSON.stringify(a));

__native_SetAllocationTimeout(1, 2);

const obj = JSON.parse(json);
assertEquals(makeObj((a) => a), obj);
