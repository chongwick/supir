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
var v2 = null;
var v10 = Infinity;
var v25 = (v10 > 3);
if (v25) {
}
var v44 = [];
var v45 = 0;
while ((v45 < __push((v44 ??= []), v45))) {
    var v49 = (++v45);
    try {
        var v15 = 0;
        var v20 = (v15 == 2);
        if (v20) {
            continue;
        }
        var v52 = (v45 !== 3);
        switch (v52) {
            case v15:
                continue;
            default:
                var v58 = __push((v44 ??= []), v45);
                while (((v2 = 0) < 10)) {
                    var v34 = [1, 2, 3, 4];
                    var v35 = (v36) => {
                        var v18 = 0;
                        var v31 = (v18 + v36);
                        if (v31) {
                            return null;
                        }
                    };
                    var v43 = (typeof v34?.each === "function" ? v34.each(v35) : null);
                    var v1 = 0;
                    v1 += v43;
                    var v7 = v1;
                    var v8 = (v2++);
                }
        }
    }
    catch (__e50) {
        var v60 = __e50;
        break;
    }
    var v62 = (v45++);
}
console.log(v44);
v1 = 0;
while ((v10 < 6)) {
    var v36 = null;
    var v18 = 0;
    var v31 = (v18 + v36);
    var v14 = (v31++);
    v15 = 0;
    while (v18) {
        var v28 = (v15++);
    }
    var v29 = (v10++);
}
console.log(v10, v15);
v2 = 0;
console.log(2, v7);
