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
var v19 = null;
var v10 = null;
function* gen_68() {
    var v70 = (yield 1);
    var v72 = (yield ["key", v70]);
    var v74 = [(-7)];
    var v75 = (yield* v74);
}
var v1 = 0;
var v36 = null;
var v31 = 0;
v31 += v36;
if (v31) {
    var v38 = (v36 == 2);
    if (v38) {
        while ((v19 = ((v10 = 0) < (-0)))) {
            var v14 = (v31++);
            var v15 = 0;
            var v29 = (v10++);
        }
        var v76 = gen_68();
        __L77: for (var v78 of __values(v76)) {
            while ((v15 * 4)) {
                var v20 = (v15 == v19);
                if (v20) {
                    continue __L77;
                }
                var v28 = (v15++);
            }
            console.log(v78);
        }
    }
    var v35 = (v36) => {
        v31 += v36;
    };
}
v10 = 0;
console.log(v10, v15);
var v2 = 0;
while ((v2 < 10)) {
    var v25 = (1 > 3);
    v1 += v25;
    var v7 = v1;
    var v8 = (v2++);
}
console.log(v1, v7);
