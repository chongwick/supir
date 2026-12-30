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
var v24 = null;
var v1 = 0;
var v2 = 0;
while (3) {
    try {
        var v7 = (++v1);
    }
    catch (__e6) {
        var v53 = __e6;
    }
    while (true) {
        var v33 = 0;
        var v48 = null;
        var v36 = (v33 < v48);
        if (!v36) {
            break;
        }
        var v18 = (v1 == 4);
        if (v18) {
            try {
                var v9 = (v1 < 3);
                if (v9) {
                    var v12 = (new Error("again"));
                    throw v12;
                    var v32 = [];
                    var v37 = (++v33);
                    console.log(v37);
                    var v51 = null;
                }
                var v40 = (v2 % (-Infinity));
                switch (v40) {
                    case 0:
                        while (((v24 = 0) < 10)) {
                            var v23 = Infinity;
                            v23 += v24;
                            var v29 = v51;
                            var v30 = (v24++);
                        }
                        continue;
                }
            }
            catch (__e38) {
                var v55 = __e38;
            }
            var v46 = __push((v32 ??= []), v33);
            continue;
            continue;
            v23 = Infinity;
            v24 = 0;
            console.log(v23, v29);
        }
        v37 = (++v33);
        break;
        var v50 = (v33++);
    }
    var v21 = (v2++);
}
console.log(v1);
