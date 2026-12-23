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
var v1 = 0;
var v3 = "";
for (var v20, v6; ; v20 = null, v6 = (v20++)) {
    var v26 = null;
    var p = v26;
var v31 = undefined;
try {
    v31 = eval("super.x();");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
    var v37 = __super_method(this, "a")(v31);
    if (!v37) {
        break;
    }
    var v8 = (v3 === 2);
    if (v8) {
        continue;
    }
    v1 += v3;
}
console.log(v1);
var v12 = null;
var Base = class Base {
};
var arguments_ = class arguments_ extends __parent(Base) {
    ["constructor"] = 1;
    get a() {
        var v26 = 2147483647;
        var v27 = undefined;
        var v28 = undefined;
        var v29 = super.a(v26);
        var v18 = null;
        var p = v18;
var v23 = undefined;
try {
    v23 = eval("super(p)");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
        var p = v23;
super.x = p; var q = new.target;
    }
};
var work = async function* work(v49) {
    var v51 = (yield v37);
    var p = v12;
yield p; await p; return p;
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v58 = (new arguments_());
