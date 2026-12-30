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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
function foo_324(v325) {
    var v326 = ((typeof Object === "undefined" ? undefined : Object)?.getPrototypeOf?.(v325) ?? null);
    var v327 = v326;
    return v327;
}
var v3 = null;
var v4 = null;
function* g() {
    var v264 = `\n--${v4}--\n`;
    __write(v264);
    var v472 = (new Date());
    var v266 = (typeof v472?.toISOString === "function" ? v472.toISOString() : null);
    var v267 = ((typeof console === "undefined" ? undefined : console)?.log?.(v266) ?? null);
}
var v83 = (v84) => {
    var v329 = [];
    try {
        var v332 = foo_324(null);
    }
    catch (__e330) {
    if ((typeof TypeError === "function" && __e330 instanceof TypeError)) {
        var v334 = __e330;
        var v336 = __push((v329 ??= []), "raised");
        var v465 = 2;
        if (v465) {
            var v435 = g();
        }
    }
    else {
        throw __e330;
    }
    }
    var v469 = (typeof Array === "function" ? Array : __missing)(8000000);
    var v470 = (typeof v469?.keys === "function" ? v469.keys() : null);
    var v471 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v470 ?? []) ?? null);
    var v44 = (v45) => {
        var v46 = (String("hello\n") + String(""));
    };
    var v125 = (typeof v471?.forEach === "function" ? v471.forEach(v44) : null);
    if (v125) {
        var v101 = g();
    }
    var v85 = (String("") + String(0.0));
};
v3 = 0;
v4 = 0;
try {
    var v209 = "{:10.1b}";
}
catch (__e206) {
if ((typeof RangeError === "function" && __e206 instanceof RangeError)) {
    var v211 = __e206;
    var v213 = "ValueError";
}
else {
    throw __e206;
}
}
var v12 = 0;
var C = class C {
    *method(v14) {
        var v15 = null;
        var v16 = ([v15] = v14);
        var v466 = (typeof Array === "function" ? Array : __missing)(4000000);
        var v467 = (typeof v466?.keys === "function" ? v466.keys() : null);
        var v468 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v467 ?? []) ?? null);
        var v44 = (v45) => {
            var v46 = (String("hello\n") + String(""));
        };
        var v47 = (typeof v468?.forEach === "function" ? v468.forEach(v44) : null);
        if (v47) {
            var v319 = `\n--${v4}--\n`;
            __write(v319);
            var v473 = (new Date());
            var v321 = (typeof v473?.toISOString === "function" ? v473.toISOString() : null);
            var v322 = ((typeof console === "undefined" ? undefined : console)?.log?.(v321) ?? null);
        }
        var v21 = null;
        var v437 = 1;
        var v439 = 2;
        var v440 = (v437 == v439);
        var v441 = v440;
        var v22 = ([v21] = v441);
        var v24 = __assert(v3, 1);
        var v26 = __assert(v4, 0);
        v12 = (v12 + 1);
    }
};
var v29 = (new C());
var members_343 = class members_343 {
    var_private = 20;
    var_protected = "string";
    var_public = [(-100.123), "string", true];
};
var v352 = (new members_343());
var v354 = ((typeof JSON === "undefined" ? undefined : JSON)?.stringify?.(v352) ?? null);
var v31 = v29.method(v354);
var v32 = v31.next();
var v34 = __assert(v12, 1);
