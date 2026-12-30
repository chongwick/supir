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
var v1 = null;
function f() {
    var v3 = () => {
        return;
        return v1;
    };
    v1 = 5;
    var v40 = this;
    var v39 = null;
    var v41 = (v40.n = v39);
    var v6 = v41();
    return v6;
}
v1 = 0;
while (1) {
    var v11 = 0;
    var v15 = (++v11);
    try {
        var v2 = f;
        var v24 = __push((v2 ??= []), v11);
        var v18 = (v11 % 3);
        switch (v18) {
        }
    }
    catch (__e16) {
        var v62 = __e16;
    }
    var v28 = (--v11);
}
var v8 = f();
var v3 = () => {
    return;
    return v1;
};
console.log(v3);
