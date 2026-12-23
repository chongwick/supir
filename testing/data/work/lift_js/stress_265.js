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
var v1 = 0;
var v2 = null;
v2 = (v4) => {
    v1 += v4;
    var v20 = null;
    var v7 = (v20 < 5);
    if (v7) {
        var v9 = v2(v4);
        var Base = class Base {
        };
        var Sink = class Sink extends __parent(Base) {
            ["constructor"] = 1;
            constructor(v20 = false, ...v21) {
                var {k: v22} = __take(v21, "object") ?? {};
                var v28 = null;
                var p = v28;
super.x = p; var q = new.target;
var v32 = undefined;
                var v23 = super(v32);
                var p = v20;
super.x = p; var q = new.target;
var v24 = undefined;
            }
            get a() {
                var v28 = 1;
                var v29 = undefined;
                var v30 = undefined;
                var v31 = super.a(v28);
                var p = v28;
super.x = p; var q = new.target;
var v32 = undefined;
            }
            set a(v36 = 1) {
                var v37 = undefined;
                var v38 = undefined;
                var v45 = null;
                var v39 = super.a(v45);
                var p = v36;
super.x = p; var q = new.target;
            }
            ["constructor"](v44 = 1, ...v45) {
                var {k: v46} = __take(v45, "object") ?? {};
                var v47 = super.constructor(v44);
                var p = v44;
super.x = p; var q = new.target;
            }
        };
        var work = async function* work(v51) {
            var v44 = null;
            var p = v44;
var v49 = undefined;
try {
    v49 = eval("super(p)");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
            var v53 = (yield v49);
            var p = v51;
yield p; await p; return p;
            switch (v53) {
                case 1:
                    break;
            }
        };
        var Base = function Base() {};
var work = 1; var Sink = class Sink {};
        var v60 = (new Sink());
    }
    var p = v20;
try {
    eval("super.x = p; let q = new.target;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v24 = undefined;
    return v24;
};
var v12 = v2(2);
console.log(v12);
console.log(v1);
