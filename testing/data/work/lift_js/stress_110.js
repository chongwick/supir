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
function __native(name) {
    return function (...values) {
        var names = values.map((_, index) => "a" + index).join(", ");
        try {
            return new Function(names, "return %" + name + "(" + names + ");")(...values);
        } catch (error) {
            return undefined;
        }
    };
}
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
}
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
function hot(v35, v36) {
    var v37 = (v35 + v36);
    return v37;
}
var v3 = ({"zz": 1});
var v4 = v3;
var v7 = ((v4 ??= [])[4] = 2);
var Point_74 = class Point_74 {
};
async function run() {
    var v9 = (v3?.[hot]);
    var v60 = (await v9);
    return v60;
}
function area_64({w: v65, h: v67 = 2} = {}) {
    var v68 = (v65 * v67);
    return v68;
}
var v67 = null;
var v10 = v67;
console.log(v10);
var v13 = (v3?.["k"]);
var v14 = (v13 != null);
console.log(v14);
var v81 = (v3 != null);
var v82 = (v4 != null);
var v83 = (v81 && v82);
var v84 = (0 != null);
var v17 = (v83 && v84);
console.log(v17);
console.log(area_64);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
var v43 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
console.log(v43);
var v31 = null;
var a = v3;
var v32 = undefined;
try {
    v32 = eval("new.target;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
console.log(v32);
console.log(5);
var v75 = Point_74;
var v76 = (new (__constructible(v75))());
var v77 = __clone(v76);
var v78 = (delete v77?.x);
