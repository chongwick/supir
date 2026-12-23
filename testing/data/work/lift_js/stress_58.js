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
var v1 = 0;
var v5 = (v6) => {
    v1 += v6;
};
var v4 = [1, 2, 3, 4];
var v34 = null;
var v13 = (typeof v4?.each === "function" ? v4.each(v34) : null);
async function* empty_3f__14() {
    var v16 = null;
    return null;
}
var v20 = (v21) => {
    var v6 = null;
    var v8 = (v6 == 2);
    if (v8) {
        return 0;
        function fact_35(v37 = "ok?") {
            var v39 = null;
            var v58 = null;
            var v63 = v58(v58);
            v39 = (v37 * v63);
            return 4;
        }
        var v49 = fact_35(6);
        var v70 = [1, 2, 3];
        var v51 = __assert(v70, 720);
        var v53 = (typeof strlen === "function" ? strlen : __missing)("builtin");
        console.log(v53);
        var v71 = Number.EPSILON;
        while (true) {
            v71 = (typeof v70?.shift === "function" ? v70.shift() : null);
            var v74 = v71;
            if (v74) {
                v74 = (v71 < 3);
            }
            if (!v74) {
                break;
            }
            console.log(v71);
            var v58 = null;
            var v55 = "";
            v55 += v58;
            var v61 = (v55 < "f");
            if (v61) {
                var v63 = v58(v58);
            }
        }
    }
    v61 = (v55 < "f");
    return v61;
};
var v24 = empty_3f__14(v20);
console.log(v24);
console.log("ok?");
var v37 = null;
var v56 = (v58) => {
    var v55 = "";
    v55 += v58;
    var v71 = Number.EPSILON;
    return v71;
};
var v66 = v56(2);
var v38 = (v37 <= v66);
if (v38) {
    var v39 = 1;
}
var v28 = /^a.*z$/ms;
console.log(v28);
console.log(null);
