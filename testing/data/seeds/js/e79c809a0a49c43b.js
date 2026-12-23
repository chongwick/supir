function TestFunctionNames(object, names) {
  for (var i = 0; i < names.length; i++) {
    assertEquals(names[i], object[names[i]].name);
  }
}


// Array.prototype functions.
var arrayPrototypeFunctions = [
    "toString", "toLocaleString", "join", "pop", "push", "concat", "reverse",
    "shift", "unshift", "slice", "splice", "sort", "filter", "forEach",
    "some", "every", "map", "indexOf", "lastIndexOf"];

TestFunctionNames(Array.prototype, arrayPrototypeFunctions);


// Boolean prototype functions.
var booleanPrototypeFunctions = [ "toString", "valueOf" ];

TestFunctionNames(Boolean.prototype, booleanPrototypeFunctions);


// Date functions.
var dateFunctions = ["UTC", "parse", "now"];

TestFunctionNames(Date, dateFunctions);


// Date.prototype functions.
var datePrototypeFunctions = [
    "toString", "toDateString", "toTimeString", "toLocaleString",
    "toLocaleDateString", "toLocaleTimeString", "valueOf", "getTime",
    "getFullYear", "getUTCFullYear", "getMonth", "getUTCMonth",
    "getDate", "getUTCDate", "getDay", "getUTCDay", "getHours",
    "getUTCHours", "getMinutes", "getUTCMinutes", "getSeconds",
    "getUTCSeconds", "getMilliseconds", "getUTCMilliseconds",
    "getTimezoneOffset", "setTime", "setMilliseconds",
    "setUTCMilliseconds", "setSeconds", "setUTCSeconds", "setMinutes",
    "setUTCMinutes", "setHours", "setUTCHours", "setDate", "setUTCDate",
    "setMonth", "setUTCMonth", "setFullYear", "setUTCFullYear",
    "toUTCString", "getYear", "setYear"];

TestFunctionNames(Date.prototype, datePrototypeFunctions);
assertEquals(Date.prototype.toGMTString, Date.prototype.toUTCString);


// Function.prototype functions.
var functionPrototypeFunctions = [ "toString", "apply", "call" ];

TestFunctionNames(Function.prototype, functionPrototypeFunctions);

// Math functions.
var mathFunctions = [
    "random", "abs", "acos", "asin", "atan", "ceil", "cos", "exp", "floor",
    "log", "round", "sin", "sqrt", "tan", "atan2", "pow", "max", "min"];

TestFunctionNames(Math, mathFunctions);


// Number.prototype functions.
var numberPrototypeFunctions = [
    "toString", "toLocaleString", "valueOf", "toFixed", "toExponential",
    "toPrecision"];

TestFunctionNames(Number.prototype, numberPrototypeFunctions);

// Object.prototype functions.
var objectPrototypeFunctions = [
    "toString", "toLocaleString", "valueOf", "hasOwnProperty", "isPrototypeOf",
    "propertyIsEnumerable", "__defineGetter__", "__lookupGetter__",
    "__defineSetter__", "__lookupSetter__"];

TestFunctionNames(Object.prototype, objectPrototypeFunctions);

// RegExp.prototype functions.
var regExpPrototypeFunctions = ["exec", "test", "toString", "compile"];

TestFunctionNames(RegExp.prototype, regExpPrototypeFunctions);

// String functions.
var stringFunctions = ["fromCharCode"];

TestFunctionNames(String, stringFunctions);


// String.prototype functions.
var stringPrototypeFunctions = [
    "toString", "valueOf", "charAt", "charCodeAt", "concat", "indexOf",
    "lastIndexOf", "localeCompare", "match", "replace", "search", "slice",
    "split", "substring", "substr", "toLowerCase", "toLocaleLowerCase",
    "toUpperCase", "toLocaleUpperCase", "link", "anchor", "fontcolor",
    "fontsize", "big", "blink", "bold", "fixed", "italics", "small",
    "strike", "sub", "sup"];

TestFunctionNames(String.prototype, stringPrototypeFunctions);


// Global functions.
var globalFunctions = [
    "escape", "unescape", "decodeURI", "decodeURIComponent",
    "encodeURI", "encodeURIComponent", "Error", "TypeError",
    "RangeError", "SyntaxError", "ReferenceError", "EvalError",
    "URIError", "isNaN", "isFinite", "parseInt", "parseFloat",
    "eval"];

TestFunctionNames(this, globalFunctions);
