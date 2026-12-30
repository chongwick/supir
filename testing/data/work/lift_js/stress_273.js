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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
}
var v15 = null;
var v16 = null;
var eval_11 = class eval_11 {
};
var v17 = function* (v19) {
    var v2 = null;
    v16 = (v2 + v19);
    return v15;
};
function area({w: v2, h: v4 = 4} = {}) {
    var v22 = __cmp(v4, 5);
    if (v22) {
        var v23 = null;
        var v17 = function* (v19) {
            var v16 = (v2 + v19);
            var v7 = 3;
            var v15 = (delete v7?.x);
            return v15;
        };
        var v12 = eval_11;
        var v13 = (new (__constructible(v12))());
        var v14 = __clone(v13);
        var v27 = v17(v14);
        console.log(v27);
        var v28 = null;
        var v24 = v23(v28);
    }
    var v5 = (v2 * v4);
    return v5;
}
var v9 = area({ w: 3, h: 4 });
console.log(v9);
var v12 = eval_11;
var v13 = (new (__constructible(v12))());
var v14 = __clone(v13);
var v7 = 3;
v15 = (delete v7?.x);
v16 = 0;
var v23 = null;
var v27 = v17(v14);
console.log(v27);
var v28 = null;
console.log(v16);
