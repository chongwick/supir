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
var v1 = "world";
var v3 = `hello ${v1} x${3}`;
console.log(v3);
var Base_51 = class Base_51 {
    set a(v26 = null) {
        var v27 = undefined;
        var v28 = undefined;
        var v34 = null;
        var p = v34;
var v39 = undefined;
try {
    v39 = eval("super(p)");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
        var v29 = (typeof super.a === "function" ? super.a(v39) : null);
        var p = v26;
super.x = p; var q = new.target;
    }
    static hello() {
        var v20 = null;
        return v20;
    }
};
var Counter_57 = class Counter_57 extends __parent(Base_51) {
    n = true;
    static STEP = 1;
    static log = null;
};
var v60 = null;
var v70 = (new Counter_57(v60));
var v34 = null;
var v37 = __super_method(this, "constructor")(v34);
var v71 = (typeof v37?.bump === "function" ? v37.bump() : null);
console.log(v71);
var v73 = (Counter_57?.STEP);
console.log(v73);
var v74 = null;
console.log(v74);
var v78 = (typeof Base_51?.hello === "function" ? Base_51.hello() : null);
console.log(v78);
var v64 = this;
var p = v64;
try {
    eval("super.x = p; let q = new.target;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v38 = undefined;
console.log(v38);
