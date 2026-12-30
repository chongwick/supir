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
function fact_35(v37 = 5) {
    var v56 = null;
    var v39 = null;
    v56 = (v58) => {
        var v55 = 0;
        v55 += v58;
        var v61 = (v55 < 5);
        if (v61) {
            var v63 = v56(v58);
        }
        return v55;
    };
    var v66 = v56(2);
    var v38 = (v37 <= v66);
    if (v38) {
        v39 = 1;
    }
    else {
        var v44 = (v37 - 1);
        var v45 = fact_35(v44);
        v39 = (v37 * v45);
    }
    return v39;
}
var v1 = 0;
var v5 = (v6) => {
    var v8 = (v6 == 2);
    if (v8) {
        return 0;
    }
    v1 += v6;
};
var v13 = (typeof null?.each === "function" ? null.each(v5) : null);
function twice_14() {
    var v20 = (v21) => {
        var v56 = null;
        v56 = (v58) => {
            var v55 = 0;
            v55 += v58;
            var v61 = (v55 < 5);
            if (v61) {
                var v63 = v56(v58);
            }
            return v55;
        };
        var v1 = 0;
        var v22 = (v21 * v1);
        return v22;
        var v49 = fact_35(6);
        var v51 = __assert(v49, 720);
        var v53 = (typeof strlen === "function" ? strlen : __missing)("builtin");
        console.log(v53);
    };
    var v16 = null;
    return null;
}
var v20 = (v21) => {
    var v56 = null;
    v56 = (v58) => {
        var v55 = 0;
        v55 += v58;
        var v61 = (v55 < 5);
        if (v61) {
            var v63 = v56(v58);
        }
        return v55;
    };
    var v22 = (v21 * v1);
    return v22;
    var v49 = fact_35(6);
    var v51 = __assert(v49, 720);
    var v53 = (typeof strlen === "function" ? strlen : __missing)("builtin");
    console.log(v53);
};
var v24 = twice_14(v20);
console.log(v24);
console.log("ok?");
var v28 = /^a.*z$/ms;
console.log(v28);
console.log(null);
var v34 = null;
