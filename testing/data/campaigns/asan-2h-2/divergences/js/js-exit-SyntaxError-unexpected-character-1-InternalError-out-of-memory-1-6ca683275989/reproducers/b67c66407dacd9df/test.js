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
        var v456 = null;
        if (1) {
            v456 = [4, 5, 6];
        }
        var v517 = (new Array(1000));
        var v532 = (v534 = null) => {
        };
        var v536 = v532();
        var v519 = 0;
        for (; (v519 < 4000000); (++v519)) {
            var v523 = foo(v536);
            var v524 = v517.length;
            var v525 = (v524 ^ v519);
            var v526 = (v517[v525] = v523);
        }
        var v401 = null;
        var v405 = (v401 == null);
        if (v405) {
            var v636 = function () {
                var v638 = eval("var\u180efoo;");
            };
            var v639 = v636();
        }
        var v53 = (v55 = null) => {
            try {
                var v630 = function () {
                    var v632 = eval("var\u180efoo;");
                };
                var v633 = v630();
            }
            catch (__e629) {
            }
        };
        var v58 = v53();
    };
    var v376 = 0;
    var v365 = function () {
        var v445 = opt();
        var v446 = __assert(v445, true);
        return v446;
    };
    var v368 = ({"valueOf": v365});
    var v369 = [4294967296, 2.5, "3", v368];
    var v380 = v369.length;
    var v381 = (v376 % v380);
    var v382 = v369[v381];
    var v384 = foo_356(v382, 2);
    var v374 = [0, 2, 2, Number.EPSILON];
    var v385 = v374.length;
    var v386 = (v376 % v385);
    var v387 = v374[v386];
    var v388 = (v384 ^ v387);
    if (v388) {
        var v391 = (String("Error: bad result for i = ") + String(v376));
        var v393 = (String(v391) + String(": "));
        var v394 = (String(v393) + String(v384));
        throw v394;
    }
    var v59 = v57();
}
function foo_356(v357, v358) {
    var v359 = (5 & v358);
    return v359;
}
function deferred_func() {
    var C = class C {
        method1() {
            var v502 = null;
            var v507 = (String("bad value: ") + String(v502));
            var v508 = (new Error(v507));
            throw v508;
        }
    };
    var v665 = (new Array(1000));
    var v680 = (v682 = null) => {
        try {
            var v771 = function () {
                var v773 = eval("var\u180efoo;");
            };
            var v774 = v771();
        }
        catch (__e770) {
        }
    };
    var v684 = v680();
    var v671 = foo_662(v684);
    var v672 = v665.length;
    var v673 = (v672 ^ 0);
    var v674 = (v665[v673] = v671);
}
function opt() {
    var v430 = deferred_func.prototype;
    var v431 = null();
    return v431;
}
function foo_662(v663) {
    var v686 = (v663 & v663);
    return v686;
}
var v3 = (new Float64Array(65535.0));
var v4 = Reflect;
var v6 = v4.has(v3, 65535.0);
var v19 = (new Array(1000));
var v50 = (String(v6) + String(null));
if (v50) {
    var v47 = thrower();
}
var v787 = "break yield super".split(" ");
var v796 = 0;
var v808 = (v796 == 1);
if (v808) {
    var v811 = v787.push("good");
}
var v21 = 0;
for (; (v21 < 4000000); (++v21)) {
    var v53 = (v55 = null) => {
        try {
            var v630 = function () {
                var v632 = eval("var\u180efoo;");
            };
            var v633 = v630();
        }
        catch (__e629) {
        }
    };
    var v58 = v53();
    var v26 = foo(v58);
    var v27 = v19.length;
    var v28 = (v27 ^ v21);
    var v29 = (v19[v28] = v26);
}
