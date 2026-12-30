if (typeof console === "undefined") {
    globalThis.console = { log: typeof print === "function" ? print : function () {} };
}
function __assert(actual, expected) {
    try {
        if (arguments.length < 2) {
            return !!actual;
        }
        return Object.is(actual, expected) || actual == expected;
    } catch (error) {
        return false;
    }
}
function __instanceof(value, cls) {
    try {
        return typeof cls === "function" && value instanceof cls;
    } catch (error) {
        return false;
    }
}
function __clone(value) {
    try {
        if (Array.isArray(value)) {
            return value.slice();
        }
        if (value instanceof Map || value instanceof Set) {
            return new value.constructor(value);
        }
        if (typeof value === "object" && value !== null) {
            return Object.assign(Object.create(Object.getPrototypeOf(value)), value);
        }
    } catch (error) {
        return value;
    }
    return value;
}
var v59 = [4];
var v3 = ({[v59]: 1});
var v4 = v3;
var v7 = ((v3 ??= [])["k"] = 2);
console.log("dyn");
var v22 = null;
var v10 = v22;
console.log(v10);
var v13 = (v3?.["k"]);
var v14 = (v13 != null);
console.log(v14);
var v64 = (v3 != null);
var v65 = (v4 != null);
var v66 = (v64 && v65);
var v67 = (0 != null);
var v17 = (v66 && v67);
console.log(v17);
var v19 = (!3);
console.log(v19);
var v50 = 0;
var v48 = (v50 == 2);
console.log(v48);
var v27 = null;
console.log(null);
var v31 = undefined;
try {
    v31 = eval("export default 1;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
console.log(null);
while ((v50 < v3)) {
    var v32 = null;
    var v51 = (v32++);
}
var v37 = [10, [], 30];
var v42 = [1, 2, 2, v22];
v50 = 0;
var v53 = (v37?.[(-2147483648)]);
console.log(v53);
var v54 = null;
var v56 = [v37, 40];
console.log(v56);
if (v48) {
}
console.log(0);
console.log(v10, v50);
