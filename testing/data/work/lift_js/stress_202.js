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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
function twice_14() {
    var v16 = null;
    return null;
}
var v1 = 0;
var v4 = [1, 2, 3, 4];
var v5 = (v6) => {
    var v8 = (v6 == 2);
    if (v8) {
        return 0;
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
        var v49 = fact_35(6);
        var v51 = __assert(v49, 720);
        var v53 = (typeof strlen === "function" ? strlen : __missing)("builtin");
        console.log(v53);
        var v69 = ({"k": 1});
        var v70 = v69;
        var v73 = ((v70 ??= [])["k"] = 2);
        var v75 = (v69?.["ok?"]);
        var v76 = v75;
        console.log(v76);
        var v77 = null;
        var v79 = (v69?.[v77]);
        var v80 = (v79 != null);
        console.log(v80);
        var v106 = (v69 != null);
        var v107 = (v70 != null);
        var v108 = (v106 && v107);
        var v109 = (0 != null);
        var v83 = (v108 && v109);
        console.log(v83);
        var v85 = (!v69);
        __write(v85);
        console.log("__FILE__");
        var v89 = ({});
        console.log(v89);
        var v93 = null;
        console.log(null);
        var v97 = null;
        console.log(null);
    }
    v1 += v6;
};
var v13 = (typeof v4?.each === "function" ? v4.each(v5) : null);
var v20 = (v21) => {
    var v69 = ({"k": 1});
    var v75 = (v69?.["ok?"]);
    var v76 = v75;
    var v22 = (v76 * v1);
    return v22;
};
var v24 = twice_14(v20);
console.log(v24);
console.log("ok?");
var v28 = /^a.*z$/ms;
console.log(v28);
console.log(null);
var v34 = null;
