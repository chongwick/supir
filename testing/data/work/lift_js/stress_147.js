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
var v1 = 5;
do {
    v1 -= 1;
} while ((!v1 !== !0));
var v59 = null;
console.log(v59);
var Base = class Base {
};
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    constructor(v13 = 1, ...v14) {
        var {k: v15} = __take(v14, "object") ?? {};
        var v16 = super(v13);
        var p = v13;
super.x = p; var q = new.target;
var v17 = undefined;
    }
    get a() {
        var v21 = 1;
        var v22 = undefined;
        var v23 = undefined;
        var v24 = super.a(v21);
        var p = v21;
super.x = p; var q = new.target;
    }
    ["constructor"](v37 = null, ...v38) {
        var {k: v39} = __take(v38, "object") ?? {};
        var v40 = super.constructor(v37);
        var p = v37;
super.x = p; var q = new.target;
    }
};
var v52 = undefined;
try {
    v52 = eval("return 5;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v53 = (new Sink());
var v21 = null;
var v24 = __super_method(this, "a")(v21);
console.log(v24);
throw v59;
var v22 = null;
console.log(v22);
var v67 = null;
