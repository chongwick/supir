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
function __take(values, kind) {
    var last = values[values.length - 1];
    return typeof last === kind && last !== null ? values.pop() : undefined;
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
var v45 = null;
var Base = class Base {
};
var __assert_ = class __assert_ extends __parent(Base) {
    ["constructor"] = 1;
    set a(v22 = null) {
        var v23 = undefined;
        var v24 = undefined;
        var v60 = null;
        var v25 = (typeof super.a === "function" ? super.a(v60) : null);
        var p = v22;
super.x = p; var q = new.target;
    }
    constructor(v6 = 1, ...v7) {
        var {k: v8} = __take(v7, "object") ?? {};
        switch (v45) {
        }
        var v9 = super(v6);
        var p = v6;
super.x = p; var q = new.target;
    }
    ["constructor"](v60 = 1, ...v31) {
        var {k: v32} = __take(v31, "object") ?? {};
        var v33 = super.constructor(v60);
        var p = v60;
super.x = p; var q = new.target;
    }
};
var work = async function* work(v37) {
    var v38 = (await v37);
    var v39 = (yield v38);
    var p = v37;
yield p; await p; return p;
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
v45 = undefined;
var v46 = (new __assert_());
