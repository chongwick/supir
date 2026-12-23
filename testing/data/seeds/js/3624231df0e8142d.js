let arr = [];
// Make the array large enough to trigger re-checking for compaction.
arr[1000] = 0x1234;

arr.__defineGetter__(256, function () {
    // Remove the getter so we can compact the array.
    delete arr[256];
    // Trigger compaction.
    arr.unshift(1.1);
});

let results = Object.entries(arr);
__native_HeapObjectVerify(results);
__native_HeapObjectVerify(arr);
let str = results.toString();
