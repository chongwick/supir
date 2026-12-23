var x = {};
function f() { return x.y; }

// Initialize IC for nonexistent y property on x.
f();
f();

// Make x a smi.
x = 23;

// Check that we bail out from the IC.
assertEquals(undefined, f());
