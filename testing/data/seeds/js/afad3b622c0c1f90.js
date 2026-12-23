const val1 = __native_ShareObject("some value");
assertTrue(__native_IsSharedString(val1));

const wm = new WeakMap();
const key1 = {};

wm.set(key1, val1);
assertTrue(wm.get(key1) == val1);
assertTrue(__native_IsSharedString(wm.get(key1)));

gc();
assertTrue(wm.get(key1) == val1);
assertTrue(__native_IsSharedString(wm.get(key1)));

__native_SharedGC();
assertTrue(wm.get(key1) == val1);
assertTrue(__native_IsSharedString(wm.get(key1)));
