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
while (true) {
    var v9 = 1;
    var v4 = [v9, 2, 3];
    var v5 = (typeof v4?.shift === "function" ? v4.shift() : null);
    var v8 = v5;
    if (v8) {
        var v52 = Number.EPSILON;
        var v55 = "";
        v8 = (v52 < v55);
        var v13 = [];
        var v14 = 0;
        while ((v14 ** v4)) {
            var v18 = (++v14);
            var v31 = (v14++);
        }
        switch (2) {
            default:
                continue;
                break;
                var v35 = null;
                console.log(v35);
                var v48 = null;
                console.log(v48, (-7), v35, 1.5, (-0), v18, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", 1.5, "caf\xe9 \u2603", "", null);
                var v49 = 2147483647;
                var v50 = (-2147483648);
                var v51 = Number.MAX_VALUE;
                var v53 = (-Infinity);
                var v54 = "";
                var v56 = [];
                var v27 = __push((v13 ??= []), v14);
        }
        console.log(v13);
        var v32 = null;
    }
    if (!v8) {
        break;
    }
    try {
    }
    catch (__e19) {
        var v58 = __e19;
    }
    console.log(v5);
}
v4 = [v9, 2, 3];
v5 = null;
