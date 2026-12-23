function C() {}


// Create an instance of C.  Add a property to the instance and then
// remove all references to instances of C.
var o = new C();
o.x = 42;
o = null;

// Force a global GC. This will collect the maps starting from C and
// delete map transitions.
gc();

// Create a new instance of C.
o = new C();

// Test that the deleted map transitions do not show up in for in.
for (var p in o) {
  assertTrue(false);
}
