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
var v27 = null;
var v1 = Infinity;
var v37 = async () => {
    var v38 = v27;
    var v6 = null;
    var v8 = (v6 == 2);
    v38 = (1 + v8);
    var v36 = v38;
    return v38;
    function twice_14() {
        var v16 = null;
        var v4 = [1, 2, 3, 4];
        return v4;
        var v47 = ({"k": 1});
        var v67 = ({});
        var v48 = v67;
        var v51 = ((v48 ??= [])["k"] = 2);
        var v53 = (v47?.["zz"]);
        var v54 = v53;
        __write(v54);
        var v37 = null;
        var v57 = (v37?.["k"]);
        var v58 = (v57 != null);
        console.log(v58);
        var v84 = (v47 != null);
        var v85 = (v48 != null);
        var v86 = (v84 && v85);
        var v5 = 0;
        var v87 = (v5 != null);
        var v61 = (v86 && v87);
        __write(v61);
        var v6 = null;
        var v8 = (v6 == 2);
        if (v8) {
        }
        var v63 = (!v53);
        console.log(v63);
        var v21 = null;
        var v1 = Infinity;
        var v22 = (v21 * v1);
        console.log(v22);
        console.log(v67);
        var v71 = null;
        __write(null);
        var v75 = undefined;
try {
    v75 = eval("((");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
        var v28 = /^a.*z$/ms;
        console.log(v28);
        var v24 = null;
    }
};
var v5 = (v6) => {
    v1 += v6;
};
var v4 = [1, 2, 3, 4];
var v13 = (typeof v4?.prototype === "function" ? v4.prototype(v5) : null);
var v20 = (v21) => {
    var v22 = (v21 * v1);
    return v22;
};
var v38 = v27;
console.log(v38);
console.log("ok?");
v27 = null;
var v28 = /^a.*z$/ms;
console.log(v28);
__write(null);
var v33 = null;
var v34 = null;
