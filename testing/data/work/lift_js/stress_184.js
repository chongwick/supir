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
function late(v7, ...v8) {
    function inner() {
        var v10 = (v7 + v2);
        return v10;
    }
    var v12 = inner();
    return v12;
}
var v4 = late(1);
console.log(v4);
v2 = 10;
var v22 = 12;
var v98 = Number(v22);
console.log(v98);
var v16 = [1, 2];
var v20 = late(...v16);
console.log(v20);
var v108 = 0;
__L109: while ((v108 < 6)) {
    var v112 = (v108++);
    var v113 = 0;
    while ((v113 < 4)) {
        var v118 = (v113 == 2);
        if (v118) {
            continue __L109;
        }
        else {
            var v123 = (v108 > 3);
            if (v123) {
                break __L109;
            }
        }
        var v126 = (v113++);
    }
    var v127 = (v108++);
}
console.log(v108, v113);
