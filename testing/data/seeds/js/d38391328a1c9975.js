assertThrows("class C { acc\\u0065ssor value; }", SyntaxError);
assertThrows("class C { static acc\\u0065ssor value; }", SyntaxError);
