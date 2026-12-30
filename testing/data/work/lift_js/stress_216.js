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
var v64 = null;
var v29 = null;
var v24 = null;
var v1 = 0;
var v10 = 0;
var v15 = 0;
console.log(v10, v15);
var v2 = 0;
while ((v2 < __super_method(this, "__constructor")((v24 = 3)))) {
    v1 += 1;
    var v7 = v1;
    var v8 = (v2++);
}
console.log(v1, v7);
var v9 = null;
var Base = class Base {
};
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    constructor(v49 = 1, ...v50) {
        var {k: v51} = __take(v50, "object") ?? {};
        var v52 = super(v24);
        var p = v49;
super.x = p; var q = new.target;
        var work = async function* work(v80) {
            var v25 = (v10 > v24);
            if (v25) {
            }
            if (v29) {
            }
            var v81 = (await v10);
            var v82 = (yield v81);
            var p = v80;
yield p; await p; return p;
        };
    }
    get a() {
        var v57 = 1;
        var v58 = undefined;
        var v59 = undefined;
        var v60 = super.a(v57);
        var p = v57;
super.x = p; var q = new.target;
    }
    set a(v65 = 1) {
        var v66 = undefined;
        var v67 = undefined;
        var v68 = super.a(v9);
        var p = v65;
super.x = p; var q = new.target;
    }
};
while ((v10 < 6)) {
    var v14 = (v10--);
    while ((v64 = 1)) {
        var v28 = (v15++);
    }
    var v80 = null;
    v29 = (v80++);
}
var v20 = (v15 == 2);
if (v20) {
}
var v81 = v10;
var v82 = v81;
switch (v82) {
    case 1:
        break;
}
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v89 = (new Sink());
