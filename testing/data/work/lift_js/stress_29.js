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
var v1 = "b";
switch (v1) {
    case "a":
        console.log("a");
        var v19 = (v20) => {
            var v22 = (v20 == 2);
            if (v22) {
                return 0;
            }
            var v15 = 0;
            v15 += v20;
        };
    default:
        console.log("none");
    case "b":
        console.log("b");
        break;
        var v51 = ({"k": 1});
        var v52 = 2;
        var v55 = ((v52 ??= [])["k"] = 1);
        var v57 = (v51?.["zz"]);
        var v58 = v57;
        console.log(v58);
        var v61 = (v51?.["k"]);
        var v62 = (v61 != null);
        console.log(v62);
        var v84 = (v51 != null);
        var v85 = (v52 != null);
        var v86 = (v84 && v85);
        var v87 = (0 != null);
        var v65 = (v86 && v87);
        console.log(v65);
        var v67 = (!v51);
        console.log(v67);
        console.log("__FILE__");
        var v71 = ({});
        console.log(v71);
        var v75 = null;
        console.log(null);
        var v79 = null;
        console.log(null);
}
