function inlinedFunction(x) {
    if (x) // Conditional branch that will assert on a debug build if the bug is present.
        new Object;
}

function foo(x) {
    if (x) // Testing x before calling the inlined function sets up condition 2.
        inlinedFunction(x);
}

makeMasquerader(); // Invalidates the masqueradesAsUndefined watchpoint for condition 3.
for (var i = 0; i < testLoopCount; i++)
    foo({}); // Pass an object argument to set up condition 1.
