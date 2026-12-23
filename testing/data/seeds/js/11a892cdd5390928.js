assertThrows(() => Function('using x'), SyntaxError);
assertThrows(() => Function('using x, y = null'), SyntaxError);
assertThrows(() => Function('await using x'), SyntaxError);
assertThrows(() => Function('await using x, y = null'), SyntaxError);
