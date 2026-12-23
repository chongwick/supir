assertThrows(() => {
  eval('class C2 { x = 1; static { let await = 42; } }');
}, SyntaxError);

// Bug: multiple instance fields before static block
assertThrows(() => {
  eval('class C3 { a = 1; b = 2; static { let await = 99; } }');
}, SyntaxError);

// Bug: return incorrectly allowed when instance field precedes static block
assertThrows(() => {
  eval('class C5 { x = 1; static { return; } }');
}, SyntaxError);
