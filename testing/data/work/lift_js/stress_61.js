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
var v2 = null;
var v14 = null;
function area_15({w: v16, h: v18 = 2} = {}) {
    var v1 = 0;
    var v19 = (v1 * v18);
    return v19;
}
var v1 = 0;
function late(v36, ...v37) {
    function inner() {
        var v31 = 10;
        var v39 = (late + v31);
        return v39;
    }
    v2 = (v4) => {
        v1 += v4;
        console.log(v14);
        var v34 = null;
        return v34;
        var v31 = null;
        v31 = 10;
        var v45 = [null, 2];
        var v46 = v45.map(late);
        console.log(v46);
        var v49 = null;
        console.log(v49);
        var v50 = null;
    };
    var v23 = area_15({ w: v36, h: false });
    console.log(v23);
    var v24 = null;
    return v24;
}
var v45 = [null, 2];
var v49 = late(...v45);
console.log(v49);
var v50 = null;
if (v50) {
    var v9 = v2(false);
}
v2 = null;
var v12 = v2(2);
console.log(v12);
console.log(v1);
v14 = null;
