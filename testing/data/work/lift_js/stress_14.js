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
var v5 = 1;
var v2 = 2;
var v3 = () => {
    var v4 = v5;
    v4 = (String(v4) + String(v5));
    v2 = v4;
    return v4;
    var v41 = 1;
    var v42 = (-0);
    var v49 = (typeof v4 === "function" ? v4 : __missing)();
    console.log(v49, v41, v42);
};
var v9 = (typeof v3 === "function" ? v3 : __missing)();
console.log(v9, Number.MAX_VALUE, v2);
var v43 = async function* () {
    var v44 = 7;
    var v45 = "";
    v44 += v45;
    var v42 = v44;
    return v44;
    v3 = () => {
        var v4 = v5;
        v4 = (String(v4) + String(v5));
        v2 = v4;
        return v4;
        var v41 = 1;
        v42 = (-0);
        var v49 = (typeof v4 === "function" ? v4 : __missing)();
        console.log(v49, v41, v42);
    };
};
var v19 = ({"a": Infinity, [v43]: 2147483647});
var v4 = v5;
v4 = (String(v4) + String(v5));
var v36 = (delete v19?.["b"]);
var v31 = (((v19 ??= [])[v36] ??= {})[(-2147483648)] = v4);
var v14 = [3, 1, v31];
var v22 = ((v14 ??= [])[0] = 9);
var v24 = (v14[v14.length] = 4);
var v27 = ((v19 ??= [])["a"] += 5);
var v34 = [...__values((-2147483648)), Number.MAX_VALUE];
console.log(v2);
var v40 = (v14 = undefined);
