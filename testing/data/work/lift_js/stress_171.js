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
var v10 = null;
var v53 = null;
var v51 = null;
var v4 = [10, 20, 30];
var v9 = [1, 2, 2, 3];
var v39 = 0;
var v49 = (v39++);
var v46 = (v49 == 4);
if (v46) {
    function f() {
        v51 = 5;
        var v56 = v53();
        return v56;
    }
    while (((v10 = 0) < 5)) {
        var v18 = (v10++);
        while ((v39 < 3)) {
            try {
                var v29 = 0;
                var v35 = (++v29);
            }
            catch (__e34) {
                var v61 = __e34;
            }
            v53 = () => {
                return v51;
            };
            v51 = 0;
            var v58 = f();
            console.log(v51);
        }
    }
}
v10 = 0;
var v23 = [v4, 40];
console.log(v23);
var v24 = null;
var v20 = (v4?.[v24]);
console.log(v20);
var v15 = (v10 == 1);
if (v15) {
    v29 = 0;
    var v37 = (v39 < v9);
    if (v37) {
        var v40 = (new Error(v39));
        throw v40;
    }
    v39 = 0;
    console.log(v29);
}
var v26 = [40];
console.log(v26);
console.log(v9, v10);
