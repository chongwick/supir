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
var Point_11 = class Point_11 {
};
function area_1({w: v2, h: v4 = 2} = {}) {
    var v16 = 4;
    var v5 = (v2 * v4);
    return v5;
    v16 = 1;
    var v21 = "only here";
    console.log(v16, v21);
}
var v9 = area_1({ w: 3, h: 4 });
console.log(v9);
var v16 = 1;
var v18 = (v16 > 0);
if (v18) {
    v16 = 2;
    var v21 = "only here";
}
else if ((v16 < (-5))) {
}
v16 = 3;
var v12 = Point_11;
var v13 = (new (__constructible(v12))());
var v14 = __clone(v13);
var v15 = (delete v14?.x);
