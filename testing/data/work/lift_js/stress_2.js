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
var v18 = null;
var v5 = null;
var v2 = null;
function late(v7, ...v8) {
    var v47 = null;
    while ((v47 = Number.MAX_VALUE)) {
        var v27 = 0;
        var v30 = (v47 < 4);
        var v32 = (v27 == v30);
        if (v32) {
            console.log(0, v27);
            var v42 = null;
            if (v42) {
                break;
                switch (1) {
                    case "b":
                        var v40 = (v27++);
                        console.log(v40);
                        break;
                    default:
                        console.log("none");
                }
            }
            continue;
        }
        else {
        }
        v40 = (v27++);
    }
    function* await_() {
        console.log(v5);
        var v10 = (v7 + v2);
        return v10;
    }
    return v18;
}
var v22 = 0;
var v26 = (v22++);
console.log(v26);
v5 = null;
v2 = 10;
var v16 = [1, 2];
var v17 = v16.map(late);
console.log(v17);
v18 = null;
var v20 = late(...v16);
console.log(v20);
