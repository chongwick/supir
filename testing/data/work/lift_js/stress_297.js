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
function fact_1(v3 = 5) {
    var v39 = null;
    var v41 = (v39 == 2);
    if (v41) {
    }
    var v6 = null;
    return v39;
}
function twice() {
    var v49 = null;
    return null;
}
var v53 = (v54) => {
    var v6 = null;
    return v6;
};
var v57 = twice(v53);
var v3 = null;
var v11 = (v3 - (-0));
var v12 = fact_1(v11);
var v39 = (v57 * v12);
var v16 = fact_1(v39);
var v18 = __assert(false, 720);
var v38 = (v39) => {
    var v34 = 0;
    v34 += v39;
    var v23 = (v25) => {
        var v22 = 0;
        v22 += v25;
        return v22;
    };
    var v33 = (typeof v23 === "function" ? v23 : __missing)("A".repeat(65536));
    var v5 = (v3 <= v33);
    if (v5) {
        var v6 = 1;
        var v25 = null;
        var v22 = 0;
        v22 += v25;
        var v28 = (v22 < "");
        if (v28) {
            var v30 = v23(v25);
        }
        v39 = (v57 * v12);
    }
};
var v20 = (typeof strlen === "function" ? strlen : __missing)(false);
console.log(v20);
