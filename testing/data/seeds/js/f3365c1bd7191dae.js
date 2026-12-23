var global = this;
var global2 = (function(){return this;})();
assertEquals(global, global2, "direct call to local function returns global");

// Builtin that depends on value of this to compute result.
var builtin2 = Object.prototype.toString;

// Global object has class "Object" according to Object.prototype.toString.
// Builtins object displays as "[object builtins]".
assertTrue("[object builtins]" != builtin2(), "Direct call to toString");
assertTrue("[object builtins]" != builtin2.call(), "call() to toString");
assertTrue("[object builtins]" != builtin2.apply(), "call() to toString");
assertTrue("[object builtins]" != builtin2.call.call(builtin2),
           "call.call() to toString");
