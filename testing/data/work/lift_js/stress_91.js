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
var v41 = null;
var v27 = null;
var v3 = ({"k": 6});
var v4 = v3;
__write(null);
var v73 = null;
var v7 = ((v73 ??= [])["k"] = null);
var v9 = (v3?.["zz"]);
var v10 = v9;
console.log(v10);
var v11 = null;
console.log("ok?");
var v67 = null;
console.log(v67);
var v76 = (v3 != null);
var v77 = (v4 != null);
var v78 = (v76 && v77);
var v79 = (0 != null);
var v17 = (v78 && v79);
console.log(v17);
var v45 = (v46) => {
    if (null) {
        return 0;
        var v60 = (v61) => {
            return v27;
        };
        var v35 = (-2147483648);
        for (; ; v35 += 2) {
            var v61 = null;
            var v37 = (v35 < v61);
            if (!v37) {
                break;
            }
            console.log(v35);
            var v40 = null;
        }
    }
    v41 += v46;
};
var v19 = (!v45);
console.log(v19);
console.log("__FILE__");
console.log(v11);
v27 = null;
function twice_54() {
    var v56 = null;
    var v35 = (-2147483648);
    v35 += 2;
    console.log(v35);
    var v40 = null;
    return v40;
}
var v60 = (v61) => {
    return v27;
};
var v64 = twice_54(v60);
console.log(v64);
var v31 = null;
console.log(null);
v41 = 0;
var v53 = (typeof null?.each === "function" ? null.each(v45) : null);
__write(v64);
var v68 = /^a.*z$/ms;
console.log(v68);
var v74 = null;
