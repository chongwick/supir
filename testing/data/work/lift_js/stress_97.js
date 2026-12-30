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
var v4 = null;
var v1 = [];
var v2 = 0;
while ((v2 < (v4 = ""))) {
    var v6 = (++v2);
    try {
        break;
        console.log(v4);
        var v20 = null;
        var v9 = (v2 % v20);
        switch (v9) {
            case v1:
                var v15 = __push((v1 ??= []), v2);
                function* gen_21() {
                    var v23 = (yield (-0));
                    var v4 = "";
                    var v17 = null;
                    var v25 = (yield [v17, v4]);
                    var v27 = [2];
                    var v28 = (yield* v27);
                }
                for (var v31 of __values(v4)) {
                    console.log(v31);
                }
                continue;
        }
    }
    catch (__e7) {
        var v34 = __e7;
    }
    var v19 = (v2++);
}
console.log(v4);
v20 = null;
