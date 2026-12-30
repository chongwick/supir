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
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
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
var v15 = null;
function* gen_1() {
    var v3 = (yield 2147483647);
    var v6 = NaN;
    var v7 = [v6];
    var v15 = (yield* v7);
    var v5 = (yield [v15, v3]);
    v15 = (yield* v7);
    var v31 = area_23({ w: 3, h: 4 });
    console.log(v31);
    var v32 = null;
    var v34 = Point_33;
    var Point_33 = class Point_33 {
    };
    var v35 = (new (__constructible(v32))());
    function area_23({w: v24, h: v26 = 2} = {}) {
        var v15 = null;
        v15 = async function* () {
            var v14 = v24;
            var v16 = v14;
            var v7 = (v15 + 5);
            var v9 = gen_1();
            for (var v11 of __values(v9)) {
                console.log(v14);
                var v12 = null;
            }
            v14 = v24;
            return v7;
        };
        var v27 = (v24 * v26);
        return v27;
    }
    var v36 = __clone(v35);
    var v37 = (delete v36?.x);
}
var v13 = 1;
var v14 = 2;
v15 = async function* () {
    var v16 = v14;
    var v7 = (v15 + 5);
    var v9 = gen_1();
    for (var v11 of __values(v9)) {
        console.log(v14);
        var v12 = null;
    }
    var v24 = null;
    v14 = v24;
    return v7;
};
var v21 = v15();
console.log(v21, v13, v14);
