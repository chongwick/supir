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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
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
var v1 = "world";
while (true) {
    var v26 = 0;
    var v27 = (v26++);
    if (!v27) {
        break;
    }
    var v35 = 0;
    var v30 = (++v35);
    var v11 = [3];
    var v14 = null;
    var v8 = [v11, v14];
    var v12 = ({3: v8, [[]]: v11});
    __L13: for (var __entry13 of __entries(v12)) {
        v14 = __entry13[0];
        var v15 = __entry13[1];
        for (var __entry16 of __entries(v15)) {
            var v17 = __entry16[1];
            try {
            v17 += 1;
            var v33 = ([] % 3);
            var v19 = (v33 == "a");
            if (v19) {
                continue __L13;
                continue __L13;
                v14 = [];
                console.log(v14);
            }
            } finally {
                __write_back(v15, __entry16[0], v17);
            }
        }
        console.log(v14, v17);
    }
    try {
        v33 = ([] % 3);
        switch (v33) {
        }
    }
    catch (__e31) {
        var v41 = __e31;
        break;
    }
    v27 = (v26++);
    var v39 = __push((v14 ??= []), v26);
}
var v3 = `hello ${v1} x${3}`;
console.log(v3);
v11 = [3];
v8 = [v11, v14];
v12 = ({3: v8, [[]]: v11});
