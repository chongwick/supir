assertThrows(() => eval("let[class x{...x}]"), SyntaxError);
