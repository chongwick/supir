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
function __parent(value) {
    if (value === null) {
        return value;
    }
    try {
        Reflect.construct(Object, [], value);
        if (value.prototype === null || typeof value.prototype === "object") {
            return value;
        }
    } catch (error) {
        return class {};
    }
    return class {};
}
var v4 = [3, 1, 2];
var v62 = 12;
var v63 = 5;
var v76 = (String(v62) + String(v63));
console.log(v76);
var v77 = null;
var v9 = ({"a": 1, [v77]: 2});
var v12 = ((v4 ??= [])[0] = 9);
var v14 = __push((v4 ??= []), 4);
var v17 = ((v9 ??= [])["a"] += 5);
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = 7);
var v24 = [...__values(v4), []];
var v26 = (delete v9?.["b"]);
var v28 = (v24?.[1]);
console.log(v28);
var v30 = (v4 = undefined);
var Base_31 = class Base_31 {
    static hello() {
        return false;
    }
};
var Counter_37 = class Counter_37 extends __parent(Base_31) {
    n = 0;
    static STEP = 8;
    static log = null;
    constructor(v40 = 1) {
        super(...arguments);
        var v41 = this;
        var v42 = (v41.n = v40);
    }
    bump() {
        var v44 = this;
        var v46 = (v44.n += 2);
        var v47 = (v44?.n);
        return v47;
    }
};
var v50 = (new Counter_37(3));
var v51 = (typeof v50?.bump === "function" ? v50.bump() : null);
console.log(v51);
var v52 = null;
var v53 = (Counter_37?.STEP);
console.log(v53);
var v56 = (v50?.["n"]);
console.log(v56);
var v57 = null;
var v58 = (typeof Base_31?.hello === "function" ? Base_31.hello() : null);
console.log(v58);
var v60 = __instanceof(v50, Base_31);
console.log(v60);
