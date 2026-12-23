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
var v2 = null;
var v1 = 0;
function f() {
    var v44 = 5;
    var v36 = null;
    var v31 = 0;
    v31 += v36;
    var v49 = v31();
    return v49;
}
var v10 = 0;
while (true) {
    var v15 = false;
    console.log(v10, v15);
    var v30 = null;
    var v13 = (v30 < 6);
    if (!v13) {
        break;
    }
    var v35 = (v36) => {
        var v25 = (v10 > 3);
        if (v25) {
            return 0;
        }
        var v31 = 0;
        v31 += v36;
    };
    var v14 = (v35++);
    var v29 = (v10++);
}
console.log(v10, v15);
v30 = null;
while ((v2 = (-0))) {
    var v36 = null;
    var v20 = (v36 == 6);
    if (v20) {
        continue;
        while (true) {
            var v44 = 0;
            console.log(v44);
            var v52 = null;
            var v5 = (v52 < 10);
            if (!v5) {
                break;
            }
            v13 = (v30 < 6);
            v1 += v13;
            var v7 = v1;
            var v8 = (v2++);
        }
    }
    var v46 = () => {
        return v44;
        v35 = (v36) => {
            var v25 = (v10 > 3);
            if (v25) {
                return 0;
            }
            var v31 = 0;
            v31 += v36;
        };
    };
    var v28 = (v15++);
}
if (1) {
}
console.log(v1, v7);
