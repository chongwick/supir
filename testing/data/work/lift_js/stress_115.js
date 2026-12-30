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
var v27 = null;
var v32 = null;
var v63 = null;
var v35 = 0;
var v38 = (v35 < 4);
var v7 = [3];
var v8 = ({"a": v38, "b": v7});
__L9: for (var __entry9 of __entries(v8)) {
    var v10 = __entry9[0];
    var v11 = __entry9[1];
    for (var __entry12 of __entries(v35)) {
        var v13 = __entry12[1];
        try {
        var v65 = 0;
        for (; (v63 = (v65 < 6)); v65 += 2) {
            console.log(v65);
        }
        var v15 = (v13 == 2);
        if (v15) {
            continue __L9;
            v13 = 0;
            var v30 = Infinity;
            console.log(v30, v35);
            var v22 = (-2147483648);
            while (((v32 = 6) < 10)) {
                var v55 = (v56) => {
                    while ((v30 | v32)) {
                        var v34 = (v30++);
                        v35 = 0;
                        var v49 = (v30--);
                        var v45 = (v30 > 3);
                        if (v45) {
                            break;
                        }
                    }
                    if (v27) {
                        return 0;
                    }
                    var v51 = 0;
                    v51 **= v56;
                };
                var v21 = (v13 + v63);
                v27 = v21;
                var v28 = (v22++);
            }
            console.log(2, v27);
        }
        while (v38) {
            var v40 = ("a" == 2);
            if (v40) {
                continue;
            }
            var v56 = null;
            var v51 = 0;
            v51 **= v56;
            var v48 = (v51++);
        }
        v13 += 1;
        } finally {
            __write_back(v35, __entry12[0], v13);
        }
    }
    console.log(v10, v13);
}
