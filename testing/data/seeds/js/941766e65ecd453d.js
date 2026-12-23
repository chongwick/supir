const old = {};
old.bar = 100;

gc();
assertFalse(__native_InYoungGeneration(old));

const foo = 'a'.repeat(9);
assertTrue(__native_InYoungGeneration(foo));
assertTrue(__native_IsInPlaceInternalizableString(foo));

// Create old-to-new reference.
old.foo = foo;

// Full GC would usally promote that string into old space,
// with --shared-string-table it is promoted into shared heap
// instead. This should create an old-to-shared reference from
// an old-to-new slot.
gc();

// An additional full GC for heap verification.
gc();
