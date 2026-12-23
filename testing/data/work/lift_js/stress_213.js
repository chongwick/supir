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
var v3 = ({"k": 1});
var v4 = v3;
var v7 = ((v4 ??= [])["k"] = 2);
var v19 = (!v3);
var v10 = v19;
__write(v10);
var v11 = null;
var v31 = null;
var v13 = (v31?.["k"]);
var v14 = (v13 != null);
console.log(v14);
console.log(2);
console.log(v19);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
console.log(null);
var v38 = [1, true, 3, 4];
var v39 = null;
var v40 = (-Infinity);
var v41 = null;
var v42 = ([v39, v40, ...v19] = 1);
var v43 = ([v40, v39] = v38);
console.log(v42, v7, v41);
var v48 = [3, Number.MAX_VALUE, 2];
var v53 = ({"a": 2, [v3]: 2});
var v56 = ((v48 ??= [])[0] = 9);
var v26 = 5;
var v70 = (delete v26?.["b"]);
var v58 = __push((v70 ??= []), 4);
var v35 = true;
var v61 = ((v35 ??= [])["a"] += 5);
var v65 = (((v11 ??= [])["c"] ??= {})[0] = 7);
var v68 = [...__values(v48), v13];
console.log(4);
var v74 = (v48 = undefined);
