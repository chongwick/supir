assertTrue(__native_StringWrapperToPrimitiveProtector());

// Setting valueOf on a string primitive doesn't invalidated the protector
// and also doesn't change the concatenation result.
let x = "old";
x.valueOf = () => { return 'new'; }

assertTrue(__native_StringWrapperToPrimitiveProtector());

assertEquals('got old', 'got ' + x);
