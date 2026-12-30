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
var v2 = (new WeakSet());
var v11 = (String("O:12:\"DateTimeZone\":2:{s:13:\"timezone_type\";i:3;s:8:\"timezone\";s:17:\"Ame") + String("\x00"));
var v13 = (v11 ?? "rica/New_York\";}");
function* gen2_24() {
    var v43 = "bar";
    var v44 = (yield v43);
    var v45 = (yield v43);
}
var v32 = gen2_24();
for (var v48 of __values(v32)) {
}
try {
    var v15 = ((typeof JSON === "undefined" ? undefined : JSON)?.parse?.(v13) ?? null);
}
catch (__e14) {
if ((typeof Error === "function" && __e14 instanceof Error)) {
    var v17 = __e14;
    var v63 = (v17?.constructor);
    var v18 = (v63?.name);
    var v20 = (v17?.message);
    __write(v18, (-0), v20, "00");
}
else {
    throw __e14;
}
}
var v3 = ({});
var v4 = (typeof gc === "function" ? gc : __missing)();
var v7 = (new Int8Array(251658240));
var v8 = v3.add(v2);
