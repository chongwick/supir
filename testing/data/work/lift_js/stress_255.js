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
var v36 = null;
var v1 = 0;
var v2 = 0;
console.log(v1);
var Point_33 = class Point_33 {
};
while ((v36 = __clone((new (__constructible(Point_33))())))) {
    var v32 = (++v2);
    try {
        if (3) {
            function area_23({w: v24, h: v26 = null} = {}) {
                var v27 = (v24 == 4);
                return v27;
            }
            continue;
            var v31 = area_23({ w: v2, h: 4 });
            var v9 = (v1 < v31);
            if (v9) {
                var v12 = (new Error(3));
                throw v12;
            }
        }
        var v7 = (++v1);
        continue;
    }
    catch (__e6) {
        var v39 = __e6;
    }
}
