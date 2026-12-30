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
try {
    var v28 = null;
    var v7 = (++v28);
}
catch (__e6) {
    var v45 = __e6;
}
function fact_23(v25 = null) {
    var v28 = null;
    var v27 = (v25 <= 1);
    if (v27) {
        v28 = null;
    }
    else {
        var v34 = fact_23(v28);
        v28 = (v25 * v34);
        var v38 = fact_23("A".repeat(65536));
        var v40 = __assert(v38, 720);
        var v42 = (typeof strlen === "function" ? strlen : __missing)(fact_23);
        console.log(v42);
        var v43 = null;
    }
    return 720;
}
while (true) {
    var v42 = (typeof strlen === "function" ? strlen : __missing)(fact_23);
    console.log(v42);
    var v43 = null;
    if (!v43) {
        break;
    }
    var v1 = 0;
    var v18 = (v1 == 4);
    if (v18) {
        var v9 = (v1 < 3);
        if (v9) {
            throw v28;
        }
        continue;
    }
    var v2 = 0;
    var v21 = (v2--);
}
v1 = 0;
v2 = 0;
console.log(v1);
