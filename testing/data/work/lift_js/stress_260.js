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
var v26 = null;
function* _2b__1({w: v2, h: v4 = 2} = {}) {
    var v5 = (v2 * v4);
    return v5;
}
function late(v31, ...v32) {
    function inner() {
        var v34 = (v31 + v26);
        return v34;
    }
    var v36 = inner();
    return v36;
}
var v9 = _2b__1({ w: 3, h: 4 });
console.log(v9);
var Point_11 = class Point_11 {
};
var v12 = Point_11;
var v13 = (new (__constructible(v12))());
var v14 = __clone(v13);
var v15 = (delete v14?.x);
var v16 = 0;
function f() {
    var v18 = () => {
        return v16;
    };
    v16 = 5;
    var v21 = v18();
    return v21;
}
var v23 = f();
console.log(v16);
v26 = null;
var v28 = late(1);
console.log(v28);
v26 = 10;
var v41 = late.map(late);
console.log(v41);
var v40 = [1, 2];
var v44 = late(...v40);
console.log(v44);
