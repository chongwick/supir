assertThrows(
    () => eval('(async function() { for await (let a, [a] of x) {} })'),
    SyntaxError, "Identifier 'a' has already been declared");
