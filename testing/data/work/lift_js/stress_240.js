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
function inner() {
    var v43 = null;
    var p = v43;
var v48 = undefined;
try {
    v48 = eval("super(p)");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
    return v48;
}
var v2 = null;
var Base = class Base {
};
function late(v7, ...v8) {
    var v12 = inner();
    return v12;
    var Sink = class Sink extends __parent(Base) {
        ["constructor"] = 1208925819614629174706176n;
        static async *Object(v51 = 1, ...v52) {
            var {k: v53} = __take(v52, "object") ?? {};
            var p = v7;
super.x = p; var q = new.target;
var v47 = undefined;
            var v54 = super.constructor(v47);
            var p = v51;
super.x = p; var q = new.target;
        }
    };
    var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v66 = undefined;
    var v67 = (new Sink());
}
var v4 = late(1);
console.log(v4);
v2 = 10;
var v17 = (9223372036854775807).map(late);
console.log(v17);
var v16 = [1, 2];
var v20 = late(...v16);
console.log(v20);
