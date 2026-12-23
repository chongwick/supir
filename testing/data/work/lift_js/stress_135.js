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
var __31 = class __31 {
    static hello() {
        return "hi";
    }
};
var Counter_37 = class Counter_37 extends __parent(__31) {
    n = 0;
    static STEP = 8;
    static log = null;
    bump() {
        var v44 = this;
        var v47 = (v44?.n);
        var v46 = (v47.n += true);
        return 7;
    }
};
var v50 = (new Counter_37(4));
var v51 = (typeof v50?.bump === "function" ? v50.bump() : null);
var v4 = [3, 1, v51];
var v5 = "a";
var v9 = ({[v5]: 1, "b": 4});
var v12 = ((v4 ??= [])[0] = 9);
var v58 = (typeof __31?.hello === "function" ? __31.hello() : null);
var v21 = (((v9 ??= [])[v58] ??= {})["d"] = 7);
var v44 = this;
var v14 = __push((v21 ??= []), v44);
var v60 = __instanceof(v50, __31);
console.log(v60);
var v61 = null;
var v17 = ((v61 ??= [])[v5] += 0);
var v24 = [...__values(v4), 0];
var v25 = "b";
var v26 = (delete v25?.[v58]);
var v28 = (v24?.[1]);
console.log(v28);
var v30 = (v4 = undefined);
console.log(v51);
console.log(9);
console.log(2147483647);
console.log(v58);
