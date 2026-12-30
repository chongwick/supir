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
var Base = class Base {
};
var v4 = [10, 20, 30];
var v9 = [1, 2, 2, 3];
var v10 = 0;
while (true) {
    var v59 = null;
    var v76 = v59;
    var v13 = (v76 < 5);
    if (!v13) {
        break;
    }
    var v15 = (v10 == v10);
    if (v15) {
        break;
    }
    var v18 = (v10++);
}
var v20 = (v4?.[1]);
console.log(v20);
var v50 = 1;
var p = v50;
try {
    eval("super.x = p; let q = new.target;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v55 = undefined;
var v23 = [v4, v55];
console.log(v23);
var v26 = [4];
console.log(v26);
console.log(v9, v10);
var v29 = 0;
function f() {
    var v31 = () => {
        return v29;
        var static_ = class static_ extends __parent(Base) {
            ["constructor"] = 5;
            static *prototype_(v43 = 1, ...v44) {
                var {k: v45} = __take(v44, "object") ?? {};
                var v46 = __super_method(this, "__constructor")(v43);
                var v60 = null;
                var p = v60;
super.x = p; var q = new.target;
            }
            get a() {
                var v51 = 1;
                var v52 = undefined;
                var v53 = undefined;
                var v54 = super.a(v51);
                var p = v50;
super.x = p; var q = new.target;
v55 = undefined;
            }
            set a(v59 = 1) {
                var v60 = undefined;
                var v61 = undefined;
                var v62 = super.a(v59);
                var p = v59;
super.x = p; var q = new.target;
            }
            ["constructor"](v67 = null, ...v68) {
                var {k: v69} = __take(v68, "object") ?? {};
                var v62 = super.a(v59);
                var v70 = super.constructor(v62);
                var p = v67;
super.x = p; var q = new.target;
            }
        };
    };
    v29 = 5;
    var v34 = v31();
    return v34;
}
var work = async function* work(v74) {
    v76 = (yield v59);
    var p = v74;
yield p; await p; return p;
    switch (v76) {
        case 1:
            break;
    }
};
var v36 = f();
console.log(v29);
