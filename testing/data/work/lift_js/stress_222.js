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
function __missing() {
    return null;
}
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
}
function* arguments_34({w: v35, h: v37 = 2} = {}) {
    return 5;
}
function fact_1(v3 = 5) {
    var v6 = null;
    var v23 = (v25) => {
        var v22 = 0;
        v22 += v25;
        var v36 = 2;
        return v36;
    };
    var v33 = v23(2);
    var v5 = (v3 <= v33);
    if (v5) {
        v6 = 1;
        var v25 = null;
        var v22 = 0;
        v22 += v25;
        var v28 = (v22 < 5);
        if (v28) {
            var v36 = null;
            var v30 = v36(v25);
        }
    }
    else {
        var v42 = arguments_34({ w: 2, h: 4 });
        var v11 = (v42 - v36);
        var v12 = fact_1(v11);
        v6 = (v3 * v12);
        console.log(v22);
        var Point_44 = class Point_44 {
        };
        var v45 = Point_44;
        var v46 = (new (__constructible(v45))());
        var v47 = __clone(v46);
        v28 = (v22 < 5);
        var v48 = (delete v28?.x);
    }
    v28 = (v22 < 5);
    return v28;
}
var v16 = fact_1(fact_1);
var v36 = null;
var v25 = null;
var v30 = v36(v25);
var v18 = __assert(v30, 720);
var v22 = 0;
v22 += v25;
var v28 = (v22 < 5);
var v48 = (delete v28?.x);
var v20 = (typeof strlen === "function" ? strlen : __missing)(v48);
console.log(v20);
