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
var v28 = null;
try {
    var v11 = 0;
    var v40 = (v11++);
    console.log(v40);
    var v20 = null;
    switch (v20) {
        case v11:
            var v21 = 0;
            __L22: while ((v21 < "")) {
                var v25 = (v21++);
                var v26 = (-0);
                while ((v26 < (v28 = 4))) {
                    var v31 = (v26 == null);
                    if (v31) {
                        var v1 = (v21 / 3);
                        if (v1) {
                            break __L22;
                        }
                        continue __L22;
                    }
                    var v39 = (v26++);
                }
                v40 = (v11++);
            }
            console.log(v21, v26);
        default:
            var v2 = 0;
            v40 = __push((v1 ??= []), v2);
    }
}
catch (__e7) {
    var v17 = __e7;
}
v1 = [];
v2 = 0;
while ((v2 < 9)) {
    var v6 = (++v1);
    var v19 = (v2++);
}
console.log(v40);
v20 = null;
