__native_DebugToggleBlockCoverage(true);

const chain = 'o' + '.p'.repeat(200000);
var o = {};

// Top-level code (Parser::ParseProgram).
assertThrows(() => eval(chain), RangeError);

// Lazily compiled function (Parser::ParseFunction). The preparser does not
// build an AST, so the visitor only runs when the function is compiled.
const f = eval(`function g() { return ${chain}; }; g`);
assertThrows(f, RangeError);
