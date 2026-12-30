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
function fact(v3 = 5) {
    var v52 = null;
    var v38 = null;
    while ((v38 = (0 < 10))) {
        var v34 = 0;
        v34 += 3;
        var v40 = 720;
        var v43 = 0;
        var v45 = 6;
        var v46 = (v43 < v45);
        var v41 = (v46++);
    }
    var v6 = null;
    console.log(v34, v40);
    var v42 = null;
    var v5 = (v42 <= v38);
    if (v5) {
        var v25 = null;
        var v22 = 0;
        v22 += v25;
        var v28 = (v22 < 5);
        if (v28) {
            var v23 = null;
            var v30 = v23(v25);
        }
        while (v30) {
            var v47 = (v43++);
            var v58 = (v43 > 3);
            if (v58) {
                break;
            }
            var v48 = 0;
            while ((v52 = 2)) {
                var v61 = (v48++);
            }
            var v62 = (v6++);
        }
        var v53 = (v48 == 2);
        if (v53) {
        }
        v6 = 1;
    }
    else {
        var v11 = (v3 - 1);
        var v12 = fact(v11);
        v6 = (v3 * v12);
        v34 = 0;
        v43 = 0;
        console.log(v12, v48);
        var v35 = 0;
    }
    return v6;
}
var v16 = fact(6);
var v18 = __assert(v16, 720);
var v22 = 0;
var v20 = (typeof strlen === "function" ? strlen : __missing)(v22);
console.log(v20);
