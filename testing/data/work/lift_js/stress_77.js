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
var v20 = 2;
console.log(v20);
var Point_11 = class Point_11 {
};
var v12 = Point_11;
v12 = (new (__constructible(v12))());
var v14 = __clone(v12);
var v15 = (delete v14?.x);
async function Object_1({w: v2, h: v4 = 2} = {}) {
    var v22 = null;
    var v40 = null;
    var v20 = "a";
    var v5 = (v20 * v4);
    return v5;
    var v30 = Number.EPSILON;
    while ((v40 = (v30 == v20))) {
        var v34 = (v30++);
        var v35 = 0;
        var v49 = (v30++);
    }
    while ((v22 = "b")) {
        if (v40) {
            continue;
        }
        else {
            var v12 = Point_11;
            var v45 = (v30 > v12);
            if (v45) {
                console.log("none");
                console.log("none");
                var v16 = "b";
                switch (v16) {
                }
                break;
            }
        }
        var v48 = (v35--);
    }
    console.log(v16, v35);
}
console.log("b");
