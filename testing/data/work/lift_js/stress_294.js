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
var v16 = null;
while (true) {
    var v4 = [1, "A".repeat(65536), 3];
    var v5 = (typeof v4?.arguments === "function" ? v4.arguments() : null);
    var v8 = v5;
    if (v8) {
        v8 = (v5 < 3);
    }
    if (!v8) {
        break;
    }
    console.log(v5);
    var v13 = 0;
    var v14 = 0;
    while ((v14 < (v16 = 3))) {
        try {
            var v19 = (++v13);
            var v21 = (v13 < 3);
            if (v21) {
                var v24 = (new Error("again"));
                throw v24;
            }
        }
        catch (__e18) {
        if ((typeof Error === "function" && __e18 instanceof Error)) {
            var v27 = __e18;
            continue;
        }
        else {
            throw __e18;
        }
        }
        var v30 = (v13 == 4);
        if (v30) {
            continue;
        }
        var v33 = (v14++);
    }
    console.log(v13);
    var v38 = [3, 1, 2];
    var v43 = ({"a": 1, 1: 2});
    var v46 = ((v38 ??= [])[v27] = 9);
    var v48 = __push((v38 ??= []), 4);
    var v51 = ((v43 ??= [])["a"] += 5);
    var v55 = (((v43 ??= [])[(-Infinity)] ??= {})["d"] = v16);
    var v58 = [...__values(v38), 0];
    var v60 = (delete v43?.["b"]);
    var v62 = (v58?.[1]);
    console.log(v62);
    var v64 = (v38 = undefined);
}
v4 = [1, "A".repeat(65536), 3];
v5 = null;
