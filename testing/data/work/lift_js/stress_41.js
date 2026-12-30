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
function __write_back(target, key, value) {
    if (target instanceof Map) {
        target.set(key, value);
    } else if (Array.isArray(target) || typeof target === "object" && target !== null
            && typeof target[Symbol.iterator] !== "function") {
        target[key] = value;
    }
}
function* __entries(value) {
    if (value === null || value === undefined) {
        return;
    }
    if (value instanceof Map) {
        yield* value.entries();
    } else if (typeof value[Symbol.iterator] === "function") {
        var index = 0;
        for (var item of value) {
            yield [index++, item];
        }
    } else {
        yield* Object.entries(value);
    }
}
var v47 = null;
var v44 = null;
var v69 = null;
var v33 = null;
var v22 = null;
var v21 = null;
var v4 = [1, 2];
var v7 = [3];
var v8 = ({"a": v4, [(-0)]: v7});
var v11 = null;
for (var __entry12 of __entries(v11)) {
    var v13 = __entry12[1];
    try {
    v22 = (v24) => {
        v21 += v24;
        var v27 = (v21 < 5);
        if (v27) {
            var v29 = v22(v24);
        }
        return v21;
        var v35 = 0;
        var v44 = 0;
        console.log(v44, v33);
        var v36 = 0;
        while ((v36 < 10)) {
            var v68 = [1, 2, 3, 4];
            var v77 = (typeof v68?.each === "function" ? v68.each(v69) : null);
            var v47 = (v44 < 6);
            v35 = (v47 + v77);
            var v41 = v35;
            var v42 = (v36++);
        }
        console.log(v35, v41);
    };
    var v15 = (v13 == 2);
    if (v15) {
        __L45: while ((v47 = ((v44 = 0) < 6))) {
            var v26 = 5;
            var v48 = (v26++);
            var v49 = NaN;
            while ((v49 < 4)) {
                var v53 = 2;
                var v54 = (v49 == v53);
                if (v54) {
                    continue __L45;
                }
                var v62 = (v49++);
            }
            var v63 = (--v44);
        }
        continue;
        v69 = (v70) => {
            var v65 = 0;
            v65 += v70;
        };
        var v70 = null;
        var v72 = (v70 >= 2);
        if (v72) {
            continue;
        }
    }
    var v59 = (v44 > "A".repeat(65536));
    if (v59) {
        break;
    }
    v13 += 1;
    } finally {
        __write_back(v11, __entry12[0], v13);
    }
}
for (var __entry9 of __entries(v8)) {
    var v10 = __entry9[0];
    v11 = __entry9[1];
    console.log(v10, v13);
    v21 = (-0);
    v22 = Infinity;
    var v32 = v22((-2147483648));
    console.log(v32);
    v33 = null;
    console.log(v21);
}
