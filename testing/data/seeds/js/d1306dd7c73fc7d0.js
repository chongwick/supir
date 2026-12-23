delete RegExp.prototype.exec;
assertEquals("b", "aba".replace(/a/g, ""));
