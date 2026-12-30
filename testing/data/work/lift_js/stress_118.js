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
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
}
function area_1({w: v2, h: v4 = 2} = {}) {
    var v42 = null;
    return v42;
}
var v42 = null;
var v9 = area_1({ w: v42, h: 4 });
console.log(v9);
var await__11 = class await__11 {
};
var v18 = ({"k": 1});
var v19 = v18;
var v22 = ((v19 ??= [])["k"] = 2);
var v24 = (v18?.["zz"]);
var v25 = v24;
console.log(v25);
console.log(area_1);
var v37 = null;
var v29 = (v37 != null);
console.log(v29);
console.log(4);
console.log("dyn");
var v38 = ({});
console.log(v38);
console.log(null);
var v46 = null;
var v4 = null;
console.log(v4);
var v12 = await__11;
var v13 = (new (__constructible(v12))());
var v14 = __clone(v13);
var v15 = (delete v14?.x);
