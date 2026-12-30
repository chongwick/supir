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
var v4 = [3, 1, 2];
var v30 = (v4 = undefined);
var v9 = ({"a": v30, "b": 2});
var v12 = ((v4 ??= [])[0] = 9);
var v14 = __push((v4 ??= []), (-2147483648));
var v45 = "world";
var v47 = `hello ${v45} x${"none"}`;
console.log(v47);
var v48 = null;
var v17 = (v9[v48] += 5);
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = Number.MAX_VALUE);
var v24 = [...__values(v4), 0];
var v26 = (delete v9?.["b"]);
var v28 = (v24?.[1]);
console.log(v28);
var v31 = "b";
switch (v31) {
    case "b":
        console.log("b");
        break;
    case "a":
        __write(1);
        console.log("none");
}
