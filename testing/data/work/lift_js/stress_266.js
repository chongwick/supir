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
var v10 = null;
var v11 = null;
var v74 = null;
var v1 = 0;
function f() {
    var v3 = () => {
        var v14 = null;
        var v55 = null;
        var v84 = v74(2);
        var v56 = (v55 <= v84);
        if (v56) {
            var v57 = 1;
        }
        if (2147483647) {
            while ((v14 = (v11 < 10))) {
                var v44 = (v45) => {
                    var v40 = 0;
                    v40 += v45;
                };
                var v52 = (typeof null?.each === "function" ? null.each(v44) : null);
                v10 += v52;
                var v16 = v10;
                var v17 = (v11++);
            }
        }
        return v1;
        var v45 = null;
        var v47 = (v45 == 2);
        if (v47) {
            return 0;
        }
    };
    v1 = 5;
    var v57 = null;
    var v6 = v57();
    return v6;
}
var v8 = f();
console.log(v1);
v10 = 0;
var v19 = 0;
__L20: while ((v19 < 6)) {
    var v23 = (v19++);
    var v24 = 0;
    while ((v24 < 4)) {
        var v34 = (v19 > 3);
        if (v34) {
            break __L20;
        }
        v74 = (v76) => {
            var v73 = 0;
            v73 += v76;
            var v79 = (v73 < 5);
            if (v79) {
                var v55 = null;
                var v62 = (v55 - 1);
                var v81 = v74(v62);
            }
            return v73;
        };
        var v37 = (v24++);
    }
    var v42 = 4;
    var v38 = (v42++);
}
console.log(v19, v24);
v11 = 0;
var v16 = v10;
console.log(v10, v16);
function fact_53(v55 = 5) {
    var v57 = null;
    var v62 = (v55 - 1);
    var v63 = fact_53(v62);
    v57 = (v55 * v63);
    return v57;
}
var v67 = fact_53(6);
var v69 = __assert(v67, 720);
var v14 = "builtin";
var v71 = (typeof strlen === "function" ? strlen : __missing)(v14);
console.log(v71);
