try {
  v0 = __native_ConstructConsString("", "bbbbbbbbbbbbbbc");
} catch (e) {}
try {
  Boolean.__proto__[v0] = [];
} catch (e) {}
try {
  v0 = __native_ConstructConsString("", v0);
} catch (e) {}

// Test case 2 from crbug.com/460329223
const v1 = __native_ConstructThinString("Long enoµgh 2-byte string");
const v3 = __native_ConstructConsString(v1, "ConsStringConcatenation");
