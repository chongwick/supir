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
var v51 = null;
var Base = class Base {
};
while ((v51 = [])) {
    var v52 = 0;
    var v56 = (v52++);
    var v69 = (v52--);
}
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    "9lives"(v14 = 1, ...v15) {
        var {k: v16} = __take(v15, "object") ?? {};
        var v17 = super.a(v14);
        var v6 = null;
        var p = v6;
var v11 = undefined;
try {
    v11 = eval("super(p)");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
        var p = v11;
super.x = p; var q = new.target;
    }
    set a(v22 = 1) {
        var v23 = undefined;
        var v24 = undefined;
        var v25 = super.a(v22);
        var p = v22;
super.x = p; var q = new.target;
    }
    ["constructor"](v30 = 1, ...v31) {
        var {k: v32} = __take(v31, "object") ?? {};
        var v33 = super.constructor(v30);
        var p = v30;
var undefinedName = typeof nope;
    }
};
var work = async function* work(v37) {
    var v42 = null;
    var v6 = null;
    var v9 = __super_method(this, "__constructor")(v6);
    var v39 = (yield v9);
    var v14 = null;
    var p = v14;
var v19 = undefined;
try {
    v19 = eval("super(p)");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
    var p = v19;
yield p; await p; return p;
    switch (Base) {
        case (v42 = null):
            break;
            var v47 = "world";
            var v65 = __push((v51 ??= []), v52);
            console.log(v65);
            var v15 = null;
            try {
                var v59 = (v6 % 3);
                switch (v59) {
                    case 0:
                    default:
                }
            }
            catch (__e57) {
                var v72 = __e57;
            }
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v46 = (new Sink());
