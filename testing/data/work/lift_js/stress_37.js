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
function __native(name) {
    return function (...values) {
        var names = values.map((_, index) => "a" + index).join(", ");
        try {
            return new Function(names, "return %" + name + "(" + names + ");")(...values);
        } catch (error) {
            return undefined;
        }
    };
}
function __write_back(target, key, value) {
    if (target instanceof Map) {
        target.set(key, value);
    } else if (Array.isArray(target) || typeof target === "object" && target !== null
            && typeof target[Symbol.iterator] !== "function") {
        target[key] = value;
    }
}
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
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
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
var Base_1 = class Base_1 {
    static hello() {
        return null;
    }
};
var Counter_7 = class Counter_7 extends __parent(Base_1) {
    n = 0;
    static STEP = 8;
    static log = null;
    constructor(v10 = 1) {
        super(...arguments);
        var v11 = this;
        var v12 = (v11.n = v10);
    }
    bump() {
        var v14 = this;
        var v16 = (v14.n += 2);
        var v17 = (v14?.n);
        return v17;
        function hot(v53, v54) {
            var v55 = (v53 + v54);
            return v55;
        }
        var v57 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
        var v60 = hot(1, "");
        var v61 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
        var v64 = hot(1, 1.5);
        __write(v64);
        var v67 = (typeof 1);
        console.log(v67);
        var v69 = /a\/b+\//gi;
        var v71 = v69.test("a/bb/");
        console.log(v71);
        var v73 = Math;
        var v74 = v73.PI;
        console.log(v74);
        async function save_21_() {
            var v78 = (await 7);
            return v78;
        }
        var v80 = save_21_();
        var P = class P { #x = 1; };
    }
};
var v35 = [1, 2];
var v38 = [3];
var v39 = ({"a": v35, [Number.EPSILON]: v38});
var v14 = this;
var v17 = (v14?.n);
__L40: for (var __entry40 of __entries(v17)) {
    var v41 = __entry40[0];
    var v42 = __entry40[1];
    for (var __entry43 of __entries(v42)) {
        var v44 = __entry43[1];
        try {
        var v46 = (v44 == 2);
        if (v46) {
            continue __L40;
        }
        v44 += 1;
        } finally {
            __write_back(v42, __entry43[0], v44);
        }
    }
    console.log(v41, v44);
}
var v20 = (new Counter_7(3));
console.log(2);
var v23 = (Counter_7?.STEP);
console.log(v23);
var v26 = (v20?.["n"]);
console.log(v26);
var v28 = (typeof Base_1?.hello === "function" ? Base_1.hello() : null);
console.log(v28);
var v30 = __instanceof(v20, Base_1);
console.log(v30);
