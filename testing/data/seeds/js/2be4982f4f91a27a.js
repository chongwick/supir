const LIVE_DOUBLES = 40;
const INDEX = 3;

let source = "";
for (let i = 0; i < LIVE_DOUBLES; ++i)
    source += `const a${i} = src[${i}];\n`;
source += `const v = o[${INDEX}];\n`;
source += "return v";
for (let i = 0; i < LIVE_DOUBLES; ++i)
    source += ` + a${i}`;
source += ";\n";

const getSum = new Function("src", "o", source);
noInline(getSum);

const src = new Float64Array(LIVE_DOUBLES);
for (let i = 0; i < LIVE_DOUBLES; ++i)
    src[i] = i + 0.5;

// A typed array plus a plain object keeps the GetByVal generic: MultiGetByVal covers neither
// NonArray indexing modes nor a mix it cannot fold, so the node keeps its inline cache instead of
// becoming a specialized typed array load. Both hold the same value at INDEX, so a call's result
// does not depend on which one it saw.
const typedArray = new Float64Array(LIVE_DOUBLES);
typedArray[INDEX] = 7.25;
const plainObject = {};
plainObject[INDEX] = 7.25;

const expected = getSum(src, typedArray);
if (getSum(src, plainObject) !== expected)
    throw new Error("broken test: the two shapes must produce the same sum");

for (let i = 0; i < testLoopCount; ++i) {
    const actual = getSum(src, (i % 8) ? typedArray : plainObject);
    if (actual !== expected)
        throw new Error(`iteration ${i} produced ${actual}, expected ${expected}`);
}
