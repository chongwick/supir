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
var v20 = null;
var v34 = null;
function twice_14() {
    var v39 = null;
    var v16 = null;
    var v6 = null;
    var v8 = (v6 == 2);
    if (v8) {
        var v36 = 0;
        var v43 = (v36 % 3);
        switch (v43) {
            default:
                var v52 = [];
                var v49 = __push((v52 ??= []), v36);
                while ((v39 = (v36 ?? 9))) {
                    var v40 = (++v36);
                    var v53 = (v36++);
                    var v55 = 0;
                    var v56 = null;
                    var v66 = v56(v39);
                    console.log(v66);
                    console.log(v55);
                }
        }
        v52 = [];
        console.log(v52);
    }
    return null;
}
var v1 = 0;
var v5 = (v6) => {
    var v56 = null;
    v1 += v6;
    try {
        v56 = async function* (v58) {
            var v55 = (v34 + v58);
            var v24 = twice_14(v20);
            if (v24) {
                return;
                var v63 = v56(v58);
            }
            return v55;
        };
    }
    catch (__e41) {
        var v70 = __e41;
    }
};
var v13 = (typeof null?.each === "function" ? null.each(v5) : null);
v20 = (v21) => {
    var v22 = (v21 * v1);
    return v22;
};
var v24 = twice_14(v20);
console.log(v24);
console.log("ok?");
var v28 = /^a.*z$/ms;
console.log(v28);
console.log(null);
v34 = null;
