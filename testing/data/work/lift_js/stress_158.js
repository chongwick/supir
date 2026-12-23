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
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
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
var v4 = [3, 1, 2];
var v9 = ({"a": 1, "b": 2});
var v35 = 1;
var v12 = ((v35 ??= [])[9] = 1);
var v14 = __push((v4 ??= []), 4);
var v60 = null;
var v63 = __super_method(this, "constructor")(v60);
var v17 = ((v63 ??= [])[false] += 5);
var v36 = null;
var v39 = __super_method(this, "__constructor")(v36);
var v21 = ((v39[1] ??= {})["d"] = v4);
var v24 = [...__values(v4), 0];
var v26 = (delete v36?.[2147483647]);
console.log(1);
var v30 = (v4 = undefined);
var Base = class Base {
};
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 4;
    static *v12(v36 = 0, ...v37) {
        var {k: v38} = __take(v37, "object") ?? {};
        v39 = __super_method(this, "__constructor")(v36);
        var v13 = 4;
        var p = v13;
super.x = p; var q = new.target;
    }
    get a() {
        var v44 = 1;
        var v45 = undefined;
        var v46 = undefined;
        var v47 = super.a(v44);
        var p = v44;
super.x = p; var q = new.target;
    }
    set a(v52 = 1) {
        var v53 = undefined;
        var v54 = undefined;
        var work = async function* work(v67) {
            var v68 = (await v17);
            var v69 = (yield v68);
            switch (v69) {
                case 1:
                    break;
            }
            var p = v52;
yield p; await p; return p;
        };
        var v55 = super.a(v52);
        var p = v52;
super.x = p; var q = new.target;
    }
    ["constructor"](v60 = 1, ...v61) {
        var {k: v62} = __take(v61, "object") ?? {};
        v63 = super.constructor(v60);
        var p = v60;
super.x = p; var q = new.target;
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v76 = (new Sink());
