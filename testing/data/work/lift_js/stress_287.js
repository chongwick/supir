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
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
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
var Point_74 = class Point_74 {
};
function area_64({w: v65, h: v67 = Number.MAX_VALUE} = {}) {
    var v24 = [...__values(0), 0];
    var v28 = (v24?.[1]);
    console.log(v28);
    var v29 = null;
    var v33 = ({[v29]: 1});
    var v43 = (v33?.["k"]);
    var v44 = (v43 != null);
    var v76 = (new (__constructible(v44))());
    var v77 = __clone(v76);
    var v68 = (v77 * v67);
    return v68;
}
var v4 = [3, 1, 2];
var v9 = ({"a": 2, "b": 2});
var v12 = ((v4 ??= [])[0] = 9);
var v3 = 2;
var v14 = __push((v3 ??= []), 4);
var v17 = ((v9 ??= [])["a"] += 5);
var v21 = (((v9 ??= [])["c"] ??= {})[v12] = 7);
var v24 = [...__values(0), 0];
var v26 = (delete v9?.["b"]);
var v28 = (v24?.[1]);
console.log(v28);
var v29 = null;
var v30 = (v4 = undefined);
var v33 = ({[v29]: 1});
var v34 = v33;
var v37 = ((v34 ??= [])[false] = 2);
var v39 = (v33?.["zz"]);
var v40 = v39;
console.log(v40);
console.log("d");
var v81 = (v33 != null);
var v82 = (v26 != null);
var v83 = (v81 && v82);
var v84 = (0 != null);
var v47 = (v83 && v84);
console.log(v47);
var v49 = (!v21);
console.log(v49);
console.log("__FILE__");
var v53 = ({});
console.log(v53);
var v57 = null;
console.log(null);
var re = /[/'"]/g;
v24 = undefined;
console.log(null);
