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
function fact_1(v3 = Number.MAX_VALUE) {
    var v59 = null;
    var v6 = null;
    var v42 = ({"a": 1, "b": 1});
    var v11 = (v3 - 1);
    var v12 = fact_1(v11);
    v6 = (v42 | v12);
    return v6;
    var v37 = [3, 1, 2];
    var v45 = (v37["c"] = 9);
    var v23 = (v25) => {
        var v22 = 0;
        v22 += v59;
        return v12;
    };
    var v47 = __push((v37 ??= []), 4);
    var v50 = ((v42 ??= [])["a"] += 5);
    var v54 = "d";
    v54 = (((v42 ??= [])["c"] ??= {})[v54] = 7);
    var v33 = (typeof v23 === "function" ? v23 : __missing)(2);
    var v5 = (v3 <= v33);
    var v57 = [...__values(v5), 0];
    v59 = (delete v42?.["b"]);
    var v61 = (v57?.[1]);
    console.log(v61);
    var v63 = (v37 = undefined);
}
var v3 = null;
var v23 = (v25) => {
    var v42 = ({"a": 1, "b": 1});
    var v59 = (delete v42?.["b"]);
    var v22 = 0;
    v22 += v59;
    var v11 = (v3 - 1);
    var v12 = fact_1(v11);
    return v12;
};
var v33 = (typeof v23 === "function" ? v23 : __missing)(2);
var v5 = (v3 <= v33);
var v57 = [...__values(v5), 0];
var v61 = (v57?.[1]);
if (v61) {
    var v6 = 1;
}
var v16 = fact_1(6);
var v18 = __assert(v16, NaN);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
var v11 = (v3 - 1);
var v12 = fact_1(v11);
if (v12) {
    var v25 = null;
    var v30 = v23(v25);
}
