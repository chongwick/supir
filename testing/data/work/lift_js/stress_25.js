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
function __take(values, kind) {
    var last = values[values.length - 1];
    return typeof last === kind && last !== null ? values.pop() : undefined;
}
function __parent(value) {
    if (value === null) {
        return value;
    }
    try {
        Reflect.construct(Object, [], value);
        if (value.prototype === null || typeof value.prototype === "object") {
            return value;
        }
    } catch (error) {
        return class {};
    }
    return class {};
}
var v46 = null;
var Base = class Base {
};
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    constructor(v6 = 1, ...v7) {
        var {k: v8} = __take(v7, "object") ?? {};
        var v71 = super(v6);
        var p = v6;
super.x = p; var q = new.target;
    }
    async *__constructor(v30 = 1, ...v31) {
        var {k: v32} = __take(v31, "object") ?? {};
        var v59 = null;
        var work = async function* work(v37) {
            var v38 = (await v37);
            var v39 = (yield v38);
            var p = v59;
yield p; await p; return p;
            switch (v39) {
                case 1:
                    break;
            }
        };
        var v33 = super.constructor(v30);
        var p = v30;
super.x = p; var q = new.target;
var v34 = undefined;
        var v53 = [3];
        v30 = ({[(-Infinity)]: v46, "b": v53});
        __L55: for (var __entry55 of __entries(v30)) {
            var v56 = __entry55[0];
            var v57 = __entry55[1];
            for (var __entry58 of __entries(v57)) {
                v59 = __entry58[1];
                try {
                var v61 = (v59 == 2);
                if (v61) {
                    continue __L55;
                }
                v59 += 1;
                var v68 = 0;
                for (var v71; (v68 < 6); v71 = 2, v68 += v71) {
                    console.log(v68);
                }
                } finally {
                    __write_back(v57, __entry58[0], v59);
                }
            }
            console.log(v56, v59);
        }
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
v46 = (new Sink());
