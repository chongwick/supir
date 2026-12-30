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
function foo(v8) {
    var v11 = ({"f": 42});
    if (v8) {
        var v425 = () => {
        };
    }
}
function thrower() {
    var v57 = function () {
        var v53 = (v55 = null) => {
        };
        var v58 = v53();
    };
    var v59 = v57();
}
var v3 = (new Float64Array(65535.0));
function foo_394(v395) {
    var v396 = ({});
    var v397 = Object;
    var v400 = Math;
    var v401 = v400.ceil;
    var v402 = ({"set": v401});
    var v403 = v397.defineProperty(v396, "x", v402);
    var v404 = (v396.x = v395);
}
var v4 = Reflect;
var v6 = v4.has(v3, 65535.0);
var v19 = (new Array(1000));
var v330 = 0;
var v257 = 0;
for (; (v257 < 4000000); (++v257)) {
    var v331 = (++v330);
    var v333 = (v330 > 1000);
    if (v333) {
        break;
    }
    var v416 = Object;
    if (v416) {
        var v47 = thrower();
    }
    var v261 = foo(v6);
    var v214 = (v215) => {
        var v217 = (v215 ?? 1);
    };
    var v262 = v19.length;
    var v263 = (v214 ^ v262);
    var v264 = (v19[v263] = v261);
}
var v21 = 0;
for (; (v21 < 4000000); (++v21)) {
    var v440 = v19.push("getter");
}
var v417 = (new Float64Array(65535.0));
