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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
var v4 = [3, 2, ""];
var v33 = 0;
var v35 = (v33 < 20);
var v9 = ({"a": v35, "b": "a"});
var v6 = 1;
var v12 = ((v6 ??= [])[0] = 9);
var v38 = __push((v4 ??= []), (-2147483648));
var v15 = 5;
var v17 = ((v9 ??= [])["a"] += v15);
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = 7);
var v24 = [(-5), 0];
var v1 = 3;
var v25 = "b";
var v26 = (delete v1?.[v25]);
console.log(v38);
for (; v35; (v33++)) {
    var v43 = 1;
    var v45 = (v43 > v25);
    if (v45) {
        v15 = 2;
        var v48 = "only here";
    }
    var v31 = (String(v17) + String(v33));
    if (v38) {
        continue;
        v43 = 4;
    }
}
var v30 = (v4 = undefined);
