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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
var v4 = [3, 9, (-2147483648)];
var v31 = 1;
var v32 = 2;
__write(0, v31, v32);
var v40 = null;
var v9 = ({"a": v40, [false]: 2});
var v12 = ((v4 ??= [])[0] = Number.EPSILON);
var v14 = __push((v4 ??= []), 4);
var v33 = () => {
    var v34 = 1;
    v34 += "a";
    v32 = 7;
    return v34;
};
var v39 = (typeof v33 === "function" ? v33 : __missing)();
var v24 = [v40, v39];
var v34 = 1;
var v28 = (v24?.[v34]);
var v17 = ((v28 ??= [])["a"] += NaN);
var v8 = 2;
var v21 = (((v8 ??= [])["c"] ??= {})[Number.EPSILON] = 7);
var v26 = (delete v9?.["b"]);
console.log(v28);
var v30 = (v4 = undefined);
v32 = 2;
