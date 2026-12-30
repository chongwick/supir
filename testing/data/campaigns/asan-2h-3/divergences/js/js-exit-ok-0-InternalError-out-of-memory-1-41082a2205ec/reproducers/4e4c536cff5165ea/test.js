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
    var v413 = returnConstantByValue_395();
    var v410 = v413;
    var v416 = ((typeof console === "undefined" ? undefined : console)?.log?.(4, v410) ?? null);
    return v416;
}
function returnConstantByValue_395() {
    return 100;
}
var v3 = null;
var v4 = null;
function* g() {
    var v264 = `\n--${v4}--\n`;
    __write(v264);
    var v532 = (new Date());
    var v266 = (typeof v532?.toISOString === "function" ? v532.toISOString() : null);
    var v267 = ((typeof console === "undefined" ? undefined : console)?.log?.(v266) ?? null);
}
var v83 = (v84) => {
    var v329 = [];
    try {
        var v332 = foo_324(null);
        function returnConstantByRef_356() {
            var v496 = [];
            try {
                var v499 = foo_324(null);
                function returnConstantByRef_513() {
                    return 100;
                }
            }
            catch (__e497) {
            if ((typeof TypeError === "function" && __e497 instanceof TypeError)) {
                var v501 = __e497;
                var v503 = __push((v496 ??= []), "raised");
            }
            else {
                throw __e497;
            }
            }
            return 100;
        }
    }
    catch (__e330) {
    if ((typeof TypeError === "function" && __e330 instanceof TypeError)) {
        var v334 = __e330;
        var v336 = __push((v329 ??= []), "raised");
    }
    else {
        throw __e330;
    }
    }
    var v529 = (typeof Array === "function" ? Array : __missing)(8000000);
    var v530 = (typeof v529?.keys === "function" ? v529.keys() : null);
    var v531 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v530 ?? []) ?? null);
    var v44 = (v45) => {
        var v46 = (String("hello\n") + String(""));
    };
    var v125 = (typeof v531?.forEach === "function" ? v531.forEach(v44) : null);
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
        var v526 = (typeof Array === "function" ? Array : __missing)(4000000);
        var v527 = (typeof v526?.keys === "function" ? v526.keys() : null);
        var v528 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v527 ?? []) ?? null);
        var v44 = (v45) => {
            var v46 = (String("hello\n") + String(""));
        };
        var v47 = (typeof v528?.forEach === "function" ? v528.forEach(v44) : null);
        if (v47) {
            var v319 = `\n--${v4}--\n`;
            __write(v319);
            var v533 = (new Date());
            var v321 = (typeof v533?.toISOString === "function" ? v533.toISOString() : null);
            var v322 = ((typeof console === "undefined" ? undefined : console)?.log?.(v321) ?? null);
        }
        var v21 = null;
        var v22 = ([v21] = v15);
        var v24 = __assert(v3, 1);
        var v26 = __assert(v4, 0);
        v12 = (v12 + 1);
    }
};
var v29 = (new C());
var members_343 = class members_343 {
    var_private = 10;
    var_protected = "string";
    var_public = [(-100.123), "string", 1e-07];
};
var v352 = (new members_343());
var v354 = ((typeof JSON === "undefined" ? undefined : JSON)?.stringify?.(v352) ?? null);
var v31 = v29.method(v354);
var v32 = v31.next();
var v34 = __assert(v12, 1);
