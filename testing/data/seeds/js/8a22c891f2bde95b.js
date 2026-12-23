function Migrator(o) {
  return o.foo;
};
__native_PrepareFunctionForOptimization(Migrator);
function Loader(o) {
  return o[0];
};
__native_PrepareFunctionForOptimization(Loader);
var first_smi_array = [1];
var second_smi_array = [2];
var first_object_array = ["first"];
var second_object_array = ["string"];

assertTrue(__native_HasSmiElements(first_smi_array));
assertTrue(__native_HasSmiElements(second_smi_array));
assertTrue(__native_HasObjectElements(first_object_array));
assertTrue(__native_HasObjectElements(second_object_array));

// Prepare identical transition chains for smi and object arrays.
first_smi_array.foo = 0;
second_smi_array.foo = 0;
first_object_array.foo = 0;
second_object_array.foo = 0;

// Collect type feedback for not-yet-deprecated original object array map.
for (var i = 0; i < 3; i++) Migrator(second_object_array);

// Blaze a migration trail for smi array maps.
// This marks the migrated smi array map as a migration target.
first_smi_array.foo = 0.5;
print(second_smi_array.foo);

// Deprecate original object array map.
// Use TryMigrate from deferred optimized code to migrate second object array.
first_object_array.foo = 0.5;
__native_OptimizeFunctionOnNextCall(Migrator);
Migrator(second_object_array);

// |second_object_array| now erroneously has a smi map.
// Optimized code assuming smi elements will expose this.

for (var i = 0; i < 3; i++) Loader(second_smi_array);
__native_OptimizeFunctionOnNextCall(Loader);
assertEquals("string", Loader(second_object_array));

// Any of the following checks will also fail:
assertTrue(__native_HasObjectElements(second_object_array));
assertFalse(__native_HasSmiElements(second_object_array));
assertTrue(__native_HaveSameMap(first_object_array, second_object_array));
assertFalse(__native_HaveSameMap(first_smi_array, second_object_array));

__native_ClearFunctionFeedback(Loader);
__native_ClearFunctionFeedback(Migrator);
