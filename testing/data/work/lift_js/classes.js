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
function __super_method(value, name) {
    try {
        var method = Object.getPrototypeOf(Object.getPrototypeOf(value))[name];
        if (typeof method === "function" && name !== "__constructor") {
            return method.bind(value);
        }
    } catch (error) {
        return function () {};
    }
    return function () {};
}
var Base = class Base {
    constructor(v3) {
        var v4 = this;
        var v5 = (v4.n = v3);
    }
    hello() {
        return "base";
    }
};
var Derived = class Derived extends __parent(Base) {
    constructor() {
        var v12 = super(41);
    }
    __constructor() {
        var v15 = __super_method(this, "__constructor")(41);
    }
    hello() {
        var v17 = () => {
            var v18 = super.hello();
            return v18;
        };
        var v20 = function () {
            var v21 = __super_method(this, "hello")();
            return v21;
        };
        var v23 = v17();
        return v23;
    }
    get size() {
        var v26 = undefined;
        var v28 = 9;
        return v28;
    }
    *size(v31, v33 = 9) {
        var v34 = (yield v33);
        return v33;
    }
    set size(v37) {
        var v39 = 9;
        return v39;
    }
    *size(v42, v44 = 9) {
        var v45 = (yield v44);
        return v44;
    }
};
var v47 = (new Derived());
var v48 = v47.n;
var v49 = v47.hello();
console.log(v48, v49);
var v51 = __instanceof(v47, Base);
var v53 = __instanceof(v47, null);
var v55 = __instanceof(v47, 3);
console.log(v51, v53, v55);
