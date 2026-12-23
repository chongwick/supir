const otherRealm = createGlobalObject();

function newInt32(length) {
    return new otherRealm.SharedArrayBuffer(length);
}
noInline(newInt32);

function newUntyped(length) {
    return new otherRealm.SharedArrayBuffer(length);
}
noInline(newUntyped);

for (let i = 0; i < testLoopCount; ++i) {
    if (newInt32(8).byteLength !== 8)
        throw new Error("bad byteLength");
    if (newUntyped(i & 1 ? 8 : "8").byteLength !== 8)
        throw new Error("bad byteLength");
}
