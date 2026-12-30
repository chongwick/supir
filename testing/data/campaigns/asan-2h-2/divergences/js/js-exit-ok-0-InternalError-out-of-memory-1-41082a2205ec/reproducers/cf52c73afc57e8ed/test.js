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
    var v338 = (v8 & v8);
    return v338;
}
function thrower() {
    var v57 = function () {
        var v53 = (v55 = null) => {
        };
        var v58 = v53();
    };
    var v376 = 0;
    var v365 = function () {
        return 4;
    };
    var v368 = ({"valueOf": v365});
    var v369 = [1, 2.5, "3", v368];
    var v380 = v369.length;
    var v381 = (v376 % v380);
    var v382 = v369[v381];
    var v384 = foo_356(v382, 2);
    var v374 = [0, 2, 2, 0];
    var v385 = v374.length;
    var v386 = (v376 % v385);
    var v387 = v374[v386];
    var v388 = (v384 != v387);
    if (v388) {
        var v391 = (String("Error: bad result for i = ") + String(v376));
        var v393 = (String(v391) + String(": "));
        var v394 = (String(v393) + String(v384));
        throw v394;
    }
    var v59 = v57();
    var v410 = (v59 == null);
    if (v410) {
        var v407 = g();
    }
}
function foo_356(v357, v358) {
    var v359 = (v357 & v358);
    return v359;
}
function* g() {
    try {
        var v440 = function () {
            var v428 = (v429) => {
                var v430 = null;
                var v431 = ([v430] = v429);
                var v433 = (v430 == null);
                if (v433) {
                    var v435 = function () {
                        var v436 = (new Error());
                        throw v436;
                    };
                    v430 = v435();
                }
            };
            var v442 = [null];
            var v443 = v428(v442);
        };
        var v444 = v440();
    }
    catch (__e439) {
    }
    var v398 = null;
    v398 += 1;
    var v403 = (yield);
    var v399 = null;
    v399 += 1;
}
var v3 = (new Float64Array(65535.0));
var v4 = Reflect;
var v6 = v4.has(v3, 65535.0);
var v19 = (new Array(1000));
var v50 = (String(v6) + String(null));
if (v50) {
    var v47 = thrower();
}
var v21 = 0;
for (; (v21 < 4000000); (++v21)) {
    var v53 = (v55 = null) => {
    };
    var v58 = v53();
    var v26 = foo(v58);
    var v27 = v19.length;
    var v28 = (v21 ^ v27);
    var v29 = (v19[v28] = v26);
}
