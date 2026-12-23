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
var v1 = null;
function _5c_Foo_5c_Bar(v13, ...v14) {
    var v22 = [inner_15, 2];
    return v22;
}
function inner_15() {
    return v1;
}
v1 = 1;
var v14 = null;
__write(v14);
var v11 = null;
var v2 = v11;
v1 += _5c_Foo_5c_Bar;
v1 = "now a string";
__write(v1, v2);
var v8 = null;
v8 = 10;
var v22 = [inner_15, 2];
var v23 = v22.map(inner_15);
console.log(v23);
var v26 = _5c_Foo_5c_Bar(...v22);
console.log(v26);
