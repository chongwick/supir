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
    var v23 = null;
    var v6 = null;
    v23 = (v25) => {
        var v22 = (-0);
        v22 += v25;
        var v28 = (v22 < 5);
        if (v28) {
            var v30 = v23(v25);
        }
        return v22;
    };
    var v33 = v23(2);
    var v5 = (v3 <= v33);
    if (v5) {
        v6 = 1;
    }
    else {
        var v11 = (v3 - 1);
        var v12 = fact_1(v11);
        v6 = (v3 * v12);
    }
    return v6;
    var v38 = 0;
    __L39: while ((v38 < 6)) {
        var v42 = (v38++);
        var v43 = 0;
        while ((v43 < 4)) {
            var v48 = (v43 == v6);
            if (v48) {
                continue __L39;
            }
            else {
                var v53 = (v38 > 3);
                if (v53) {
                    break __L39;
                }
            }
            var v56 = (v43++);
        }
        var v57 = (v38++);
    }
    console.log(v38, v43);
}
var v16 = fact_1(6);
var v18 = __assert(v16, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
