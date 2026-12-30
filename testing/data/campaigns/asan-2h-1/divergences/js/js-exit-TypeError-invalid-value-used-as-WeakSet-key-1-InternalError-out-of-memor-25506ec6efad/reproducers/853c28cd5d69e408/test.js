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
function __missing() {
    return null;
}
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
var v2 = (new WeakSet());
try {
    var v11 = (String("O:12:\"DateTimeZone\":2:{s:13:\"timezone_type\";i:3;s:8:\"timezone\";s:17:\"Ame") + String("\x00"));
    var v13 = (String(v11) + String("rica/New_York\";}"));
    var v15 = ((typeof JSON === "undefined" ? undefined : JSON)?.parse?.(v13) ?? null);
    var v47 = (new Int8Array(251658240));
}
catch (__e14) {
if ((typeof Error === "function" && __e14 instanceof Error)) {
    var v17 = __e14;
    try {
        var v35 = ((typeof JSON === "undefined" ? undefined : JSON)?.parse?.(2) ?? null);
    }
    catch (__e34) {
    if ((typeof Error === "function" && __e34 instanceof Error)) {
        var v37 = __e34;
        var v205 = (v37?.constructor);
        var v38 = (v205?.name);
        var v40 = (v37?.message);
        __write(v38, NaN, v40, "\n");
    }
    else {
        throw __e34;
    }
    }
    var v204 = (v17?.constructor);
    var v18 = (v204?.name);
    var v203 = [2, (-3), 6];
    __write(v18, v203, "===DONE===\n", "\n");
}
else {
    throw __e14;
}
}
var v3 = ({});
var v4 = (typeof gc === "function" ? gc : __missing)();
var v7 = (new Int8Array(251658240));
var v8 = v2.add(true);
