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
function __write_back(target, key, value) {
    if (target instanceof Map) {
        target.set(key, value);
    } else if (Array.isArray(target) || typeof target === "object" && target !== null
            && typeof target[Symbol.iterator] !== "function") {
        target[key] = value;
    }
}
function* __entries(value) {
    if (value === null || value === undefined) {
        return;
    }
    if (value instanceof Map) {
        yield* value.entries();
    } else if (typeof value[Symbol.iterator] === "function") {
        var index = 0;
        for (var item of value) {
            yield [index++, item];
        }
    } else {
        yield* Object.entries(value);
    }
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
var Base_21 = class Base_21 {
    static hello() {
        return "hi";
    }
};
var Counter_27 = class Counter_27 extends __parent(Base_21) {
    n = 0;
    static STEP = 8;
    static log = null;
    bump() {
        var v34 = this;
        var v36 = (v34.n += 2);
        var v31 = this;
        var v30 = null;
        var v32 = (v31.n = v30);
        var v37 = (v32?.n);
        return v37;
    }
};
var v43 = (Counter_27?.STEP);
console.log(v43);
var v44 = null;
var v4 = [1, 2];
var v40 = (new Counter_27(3));
var v7 = [3];
var v8 = ({[v44]: v4, [v40]: v7});
__L9: for (var __entry9 of __entries(v8)) {
    var v10 = __entry9[0];
    var v11 = __entry9[1];
    for (var __entry12 of __entries(v11)) {
        var v13 = __entry12[1];
        try {
        var v15 = (v13 == Number.EPSILON);
        if (v15) {
            continue __L9;
        }
        v13 += 1;
        } finally {
            __write_back(v11, __entry12[0], v13);
        }
    }
    console.log(v10, v13);
    var v41 = (typeof v40?.__proto__ === "function" ? v40.__proto__() : null);
    console.log(v41);
    var v46 = (v7?.["n"]);
    console.log(v46);
    var v48 = (typeof Base_21?.hello === "function" ? Base_21.hello() : null);
    console.log(v48);
    var v50 = __instanceof(v40, Base_21);
    console.log(v50);
}
