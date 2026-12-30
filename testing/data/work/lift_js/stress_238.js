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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
async function _9lives_1({w: v2, h: v4 = 2} = {}) {
    var v5 = (v2 * v4);
    return v5;
}
var v16 = [];
var v9 = _9lives_1({ w: 3, h: v16 });
console.log(v9);
var Point_11 = class Point_11 {
};
var v12 = Point_11;
var v13 = (new (__constructible(v12))());
var v14 = __clone(v13);
var v11 = Point_11;
var v15 = (delete v11?.x);
var v17 = 0;
while (true) {
    console.log(v16);
    var v35 = null;
    if (!v35) {
        break;
    }
    var v21 = (++v17);
    try {
        var v4 = null;
        var v2 = null;
        var v5 = (v2 * v4);
        var v30 = __push((v4 ??= []), v5);
    }
    catch (__e22) {
        var v32 = __e22;
        switch (v21) {
        }
        continue;
        break;
    }
    var v34 = (v17++);
}
console.log(v16);
v35 = null;
