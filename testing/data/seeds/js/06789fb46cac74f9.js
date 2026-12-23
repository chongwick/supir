var argObj = function () {
    return arguments;
} ();

verifyProperty(argObj, "callee", {
    enumerable: false,
});
