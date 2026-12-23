function f8() {
    parseInt("-1024");
    const v12 = __native_OptimizeOsr();
}
const v14 = new Uint16Array(952);
const v16 = new Int16Array(v14);
let v18 = Object;
__native_PrepareFunctionForOptimization(f8);
for (const v23 in v16) {
    const v24 = `
        f8(Uint16Array, v18);
    `;
    eval(v24);
}
