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
var v33 = null;
var v5 = [1, 2, 3, 4];
var v6 = null;
v33 = (v35) => {
    var v14 = null;
    var v43 = (typeof v33 === "function" ? v33 : __missing)(2);
    var v15 = (v14 <= v43);
    var v21 = (v15 - 1);
    var v32 = 0;
    v32 += v21;
    return 2;
};
var v7 = null;
var v8 = null;
var v10 = ([v7, v6] = v5);
var v38 = (v10 < 5);
var v9 = ([v6, v38, ...v8] = v5);
if (v38) {
    var v35 = null;
    var v40 = v33(v35);
    function fact_12(v14 = 5) {
        var v16 = null;
        var v33 = (v35) => {
            var v15 = null;
            var v21 = (v15 - 1);
            var v32 = 0;
            v32 += v21;
            return 2;
        };
        var v43 = (typeof v33 === "function" ? v33 : __missing)(2);
        var v15 = (v14 <= v43);
        if (v15) {
            v16 = 1;
        }
        return v16;
    }
    var v14 = null;
    var v43 = (typeof v33 === "function" ? v33 : __missing)(2);
    var v15 = (v14 <= v43);
    var v21 = (v15 - 1);
    var v22 = fact_12(v21);
    var v16 = (v14 * v22);
}
console.log(6, v7, v8);
