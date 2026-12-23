assertThrows(
    'function f() { return async (p = %await()) => p; }', SyntaxError);
assertThrows(
    '(async (p = %await()) => { return new Error().stack; })();', SyntaxError);
assertThrows(
    'function f() { return class { x = %arguments(); }; }', SyntaxError);
