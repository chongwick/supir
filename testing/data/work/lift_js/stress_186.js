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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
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
var v41 = null;
var v40 = null;
var v1 = 0;
function f() {
    v1 = 5;
    var v3 = () => {
        return v1;
    };
    var v6 = v3();
    return v6;
    var v13 = [3, 1, 2];
    var v46 = __cmp(v40, 3);
    if (v46) {
        var v48 = v41(v40);
    }
    var v18 = ({"a": 1, 1: 2});
    var v12 = 2;
    var v21 = ((v12 ??= [])[0] = 9);
    var v15 = 1;
    var v23 = __push((v15 ??= []), 4);
    var v26 = ((v18 ??= [])["a"] += 5);
    var v30 = (((v18 ??= [])[v23] ??= {})["d"] = 7);
    var v33 = [...__values(3), (-2147483648)];
    var v35 = (delete v18?.[9]);
    __write(2);
    var v39 = (v13 = undefined);
}
var v49 = f();
console.log(v1);
v40 = Number.MAX_VALUE;
v41 = null;
v41 = (v43) => {
    v40 += v43;
    return v40;
};
var v18 = ({"a": 1, 1: 2});
var v35 = (delete v18?.[9]);
var v51 = v35(2);
console.log(v51);
console.log(v40);
