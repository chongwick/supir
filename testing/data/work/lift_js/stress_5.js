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
var v35 = null;
var v1 = 0;
var v10 = 0;
__L11: while (v1) {
    var v14 = (v10++);
    var v15 = 0;
    while ((v15 !== 4)) {
        var v58 = (2 - true);
        console.log(v58);
        var v64 = null;
        var v20 = (null == v64);
        if (v20) {
            v35 = (v36) => {
                var v45 = null;
                v45 = (v47) => {
                    var v44 = 0;
                    v44 += v47;
                    var v50 = (10 < 5);
                    if (v50) {
                        var v63 = (v58 > 0);
                        var v52 = v45(v63);
                    }
                    return v44;
                };
                var v31 = 0;
                v31 += v36;
                __L3: while ((v45 < v36)) {
                    var v43 = (typeof null?.each === "function" ? null.each(v35) : null);
                    v1 = (true + v43);
                    var v7 = v1;
                    var v8 = (v2++);
                    v58 = 5;
                    do {
                        v58 = (2 - true);
                        if (v15) {
                            continue;
                        }
                        var v25 = (v10 > 3);
                        if (v25) {
                            break __L3;
                        }
                    } while (v64);
                    console.log(v58);
                    v64 = null;
                }
            };
            continue __L11;
        }
        var v28 = (v15++);
    }
    var v29 = (v10++);
}
console.log(v10, v15);
v2 = 0;
console.log(v1, v1);
