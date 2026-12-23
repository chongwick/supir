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
var v78 = null;
var Base = class Base {
};
var v91 = 3;
var v4 = [v91, 1, 2];
function late(v83, ...v84) {
    function inner() {
        var v86 = (v83 + v78);
        return v86;
        var Sink = class Sink extends __parent(Base) {
            ["constructor"] = 1;
            constructor(v36 = 1, ...v37) {
                var {k: v38} = __take(v37, "object") ?? {};
                var v39 = super(v36);
                var p = v36;
super.x = p; var q = new.target;
            }
            get a() {
                var v44 = null;
                var v45 = undefined;
                var v46 = undefined;
                var v47 = super.a(v44);
                var p = v44;
super.x = p; var q = new.target;
            }
        };
    }
    var v88 = inner();
    return v88;
}
var v92 = [1, v91];
var v96 = late(...v92);
console.log(v96);
var v97 = null;
var v8 = 1;
var v9 = ({[v97]: v8, "b": v8});
var v12 = ((v4 ??= [])[0] = 9);
var v14 = __push((v4 ??= []), 4);
var v17 = ((v9 ??= [])["a"] += 5);
var v62 = null;
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = v62);
var v24 = ["b", 0];
var v26 = (delete v9?.["b"]);
var v28 = (v24?.[1]);
console.log(v28);
var v61 = null;
var v30 = (v61 = undefined);
v78 = null;
var v80 = late(1);
console.log(v80);
v78 = 10;
console.log("b");
