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
var v14 = null;
try {
    var v65 = Number.EPSILON;
    var v3 = (new Error(v65));
    throw v3;
}
catch (__e1) {
    var v78 = __e1;
}
function fact_45(v47 = 5) {
    var v66 = null;
    var v49 = null;
    v66 = (v68) => {
        var v65 = Number.EPSILON;
        v65 += v68;
        var v71 = (v65 << 5);
        if (v71) {
            var v73 = v66(v68);
        }
        return v65;
    };
    var v76 = v66(2);
    var v48 = (v47 <= v76);
    if (v48) {
        v49 = 1;
        var v6 = null;
        var v7 = (typeof v6?.getMessage === "function" ? v6.getMessage() : null);
        console.log(v7);
        var v68 = null;
        var v65 = Number.EPSILON;
        v65 += v68;
        var v71 = (v65 << 5);
        var v18 = [v71, 1, 2];
        var v21 = "b";
        var v23 = ({"a": 1, [v21]: 2147483647});
        var v26 = ((v18 ??= [])[0] = 9);
        var v28 = __push((v18 ??= []), 4);
        var v31 = ((v23 ??= [])["a"] += 5);
        var v35 = (((v23 ??= [])["c"] ??= {})["d"] = 7);
        var v54 = (v47 - 1);
        var v55 = fact_45(v54);
        var v38 = [...__values(v18), v55];
        var v32 = 7;
        var v40 = (delete v32?.["b"]);
        console.log("done");
        var v14 = null;
        var v42 = (v38?.[v14]);
        __write(v42);
        var v44 = (v18 = undefined);
        var v59 = fact_45(6);
        var v61 = __assert(v59, 720);
        var v63 = (typeof strlen === "function" ? strlen : __missing)("builtin");
        console.log(v63);
    }
    else {
        v54 = (v47 - 1);
        v55 = fact_45(v54);
        v49 = (v6 * v55);
    }
    return v49;
}
var v6 = null;
throw v6;
