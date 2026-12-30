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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
}
console.log("done");
var v44 = null;
var v4 = [3, 1, v44];
var v9 = ({"a": 0, "b": 2});
var v8 = 2;
var v18 = "boom";
var v33 = (new Error(v18));
var v12 = ((v8 ??= [])[0] = v33);
var v24 = [...__values(v4), "d"];
var v28 = (v24?.[0]);
var v14 = __push((v28 ??= []), v44);
var v17 = ((v9 ??= [])[NaN] **= 5);
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = v18);
try {
    throw v33;
    throw 0;
}
catch (__e31) {
if ((typeof Error === "function" && __e31 instanceof Error)) {
    var v36 = __e31;
    console.log(v44);
}
else {
    throw __e31;
}
}
var v26 = (delete v9?.["b"]);
__write(3);
var v30 = (v4 = undefined);
