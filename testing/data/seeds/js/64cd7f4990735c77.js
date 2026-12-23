const promises = [];
function F1() {
  const v5 = this.constructor;
  let v6;
  try {
    v6 = new v5();
  } catch (e) {
  }
  async function* f7() {
    __native_PrepareFunctionForOptimization(f7);
    for (let v10 = 0; v10 < 5; v10++) {
      __native_OptimizeOsr();
    }
  }
  const p = f7().next();
  promises[promises.length] = p;
}
new F1();
for (const p of promises) {
  p.then(() => {}, () => {});
}
