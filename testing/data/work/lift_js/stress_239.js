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
function __missing() {
    return null;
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
function* _5c_Foo_5c_Bar_1(v3 = 5) {
    var v6 = null;
    var v11 = (v3 - 1);
    var v12 = _5c_Foo_5c_Bar_1(v11);
    v6 = (v3 * v12);
    var v37 = [(-Infinity), 2, 3];
    var v38 = (typeof v37?.shift === "function" ? v37.shift() : null);
    if (v38) {
        var v41 = (v38 < 2147483647);
    }
    return 5;
}
var v16 = _5c_Foo_5c_Bar_1(6);
var v18 = __assert(v16, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
var v37 = [(-Infinity), 2, 3];
var v38 = null;
var Base = class Base {
};
var v23 = (v25) => {
    var v22 = 0;
    v22 += v25;
    return v22;
};
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    get a() {
        var v59 = 1;
        var v60 = undefined;
        var v61 = undefined;
        var v62 = super.a(v59);
        var p = v59;
super.x = p; var q = new.target;
    }
    set a(v67 = 1) {
        var v68 = undefined;
        var v69 = undefined;
        var v70 = super.a(v67);
        var p = v67;
super.x = p; var q = new.target;
    }
};
var v25 = null;
var v22 = 0;
v22 += v25;
var v28 = (v22 < 5);
if (v28) {
    var v3 = null;
    var v33 = v23(2);
    var v5 = (v3 <= v33);
    if (v5) {
        var v6 = 1;
    }
    var v75 = null;
    var p = v75;
try {
    eval("super.x = p; let q = new.target;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v79 = undefined;
    var v41 = v79;
    var v30 = v5(v41);
}
var work = async function* work(v82) {
    var v78 = __super_method(this, "constructor")(v75);
    var v83 = (await v78);
    var v84 = (yield v83);
    var v36 = 3;
    var p = v36;
try {
    eval("super();");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v39 = undefined;
    switch (v84) {
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v91 = (new Sink());
