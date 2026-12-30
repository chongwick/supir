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
var v5 = null;
var v2 = null;
var Base_21 = class Base_21 {
};
var Counter_27 = class Counter_27 extends __parent(Base_21) {
    n = 0;
    static STEP = (0 < 9);
    static log = null;
    bump() {
        var v1 = [];
        var v2 = 0;
        var v15 = __push((v1 ??= []), v2);
        var v36 = (v15.n += 2);
        var v34 = this;
        var v37 = (v34?.n);
        return v37;
    }
};
while ((v5 = ((v2 = 0) < 9))) {
    var v6 = (++v2);
    try {
        var v1 = [];
        var v15 = __push((v1 ??= []), v2);
        console.log(v1);
        var v26 = null;
        var v40 = (new Counter_27(v26));
        var v46 = (v40?.["n"]);
        console.log(v46);
        var v47 = null;
        switch (Base_21) {
            case v47:
                continue;
        }
    }
    catch (__e7) {
        var v17 = __e7;
        break;
    }
    var v19 = (v2++);
}
v1 = [];
console.log(v1);
v26 = null;
