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
function late(v62, ...v63) {
    function inner() {
        var v57 = 10;
        var v65 = (v62 + v57);
        return v65;
    }
    var v67 = inner();
    return v67;
}
function fact_1(v3 = 5) {
    var v5 = (v3 <= 1);
    if (v5) {
        var v6 = 1;
        var v22 = 0;
        var v26 = (v27) => {
            var v29 = (v27 == 2);
            if (v29) {
                return 0;
            }
            v22 += v27;
        };
        var v34 = (typeof null?.each === "function" ? null.each(v26) : null);
        function twice_35() {
            var v37 = null;
            return null;
        }
        var v41 = (v42) => {
            var v62 = null;
            var v43 = (v42 * v62);
            return v43;
        };
        var v45 = twice_35(v41);
        console.log(v45);
        var v46 = null;
        console.log("ok?");
        var v49 = /^a.*z$/ms;
        console.log(v49);
        console.log(null);
        var v55 = null;
        var v57 = null;
        var v59 = late(1);
        console.log(v59);
        v57 = 10;
        var v71 = [1, 2];
        var v72 = v71.map(late);
        console.log(v72);
        var v75 = late(...v71);
        console.log(v75);
    }
    else {
        var v11 = (v3 - 1);
        var v12 = fact_1(v11);
        v6 = (v46 * v12);
    }
    v6 = null;
    return v6;
}
var v16 = fact_1(6);
var v18 = __assert(v16, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
