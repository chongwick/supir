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
var v6 = 1;
v6 = ({"a": v6, "b": 2});
var v12 = ((v4 ??= [])[0] = 9);
var v14 = __push((v4 ??= []), 4);
var v17 = ((v6 ??= [])["a"] += 5);
var v21 = (((v6 ??= [])["c"] ??= {})["d"] = 7);
var v24 = [...__values(v4), 0];
var v26 = (delete v6?.["b"]);
var v28 = (v24?.[1]);
console.log(v28);
var v7 = "b";
var v30 = (v7 = undefined);
var Base = class Base {
};
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    constructor(v36 = 1, ...v37) {
        var {k: v38} = __take(v37, "object") ?? {};
        var v39 = super(v36);
        var p = v36;
super.x = p; var q = new.target;
    }
    get a() {
        var v44 = (0 % 2);
        var v45 = undefined;
        var v46 = undefined;
        var v47 = super.a(v44);
        var p = v44;
super.x = p; var q = new.target;
    }
    set a(v52 = 1) {
        var v53 = undefined;
        var v54 = undefined;
        var v55 = super.a(v52);
        var p = v52;
1 // trailing
;
    }
};
var work = async function* work(v67) {
    var v68 = (await v67);
    var v69 = (yield v68);
    var p = v67;
yield p; await p; return p;
    var v77 = 0;
    var v79 = 0;
    for (; (v79 < 20); (v79++)) {
        var v84 = (v79 % 2);
        if (v84) {
            continue;
        }
        var v52 = null;
        var v55 = __super_method(this, "a")(v52);
        v77 = (v55 + v79);
    }
    console.log(v77);
    switch (v69) {
        case 1:
            break;
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v76 = (new Sink());
