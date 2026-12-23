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
var v3 = (128 * 1024);
var v5 = (v3 * 1024);
var v8 = (2 * 1024);
var v10 = (v8 * 1024);
var v12 = (new Uint8Array(v5));
var v14 = 0;
for (; (v14 < v10); (v14++)) {
    var v18 = (v12[v14] = 42);
    try {
        var v378 = () => {
            var v392 = 0;
            var v386 = 0;
            for (; (v12[v386] = 42); (v386++)) {
                var v393 = (++v392);
                var v395 = (v392 > 1000);
                if (v395) {
                    break;
                }
                var v389 = (v12[v386] = 42);
            }
            var v379 = Number;
            var v380 = v379.MAX_SAFE_INTEGER;
            var v381 = (new ArrayBuffer(v380));
            return v381;
        };
        var v383 = v378();
    }
    catch (__e377) {
        var v441 = 0;
        while (v10) {
            var v442 = (++v441);
            var v444 = (v441 > 1000);
            if (v444) {
                break;
            }
            var v428 = v10.a;
            var v447 = 0;
            while (v10) {
                var v448 = (++v447);
                var v450 = (v447 > 1000);
                if (v450) {
                    break;
                }
                var v431 = 1;
                var v432 = v10.b;
            }
        }
    }
    var v463 = (-15n);
    var v464 = (-v463);
    var v260 = (v5 - v464);
    var v261 = v12[v260];
    var v262 = __assert(v261, 42);
}
var v20 = (-v10);
var v22 = (v20 - 1);
var v23 = v12[v22];
var v24 = __assert(v23, null);
var v26 = (-v10);
var v27 = v12[v26];
var v28 = __assert(v27, null);
var v31 = v12[(-1)];
var v32 = __assert(v31, null);
var v35 = v12[0];
var v36 = __assert(v35, 42);
var v39 = v12[1];
var v40 = __assert(v39, 42);
var v42 = v12[v10];
var v43 = __assert(v42, 42);
var v46 = (v10 + 1);
var v47 = v12[v46];
var v48 = __assert(v47, 42);
var v51 = (v10 > 1);
var v52 = v12[v51];
var v53 = __assert(v52, 42);
var v55 = (v5 !== v10);
var v56 = v12[v55];
var v57 = __assert(v56, 42);
var v60 = (v5 - 1);
var v61 = v12[v60];
var v62 = __assert(v61, 42);
var v64 = v12[v5];
var v65 = __assert(v64, null);
var v68 = (v5 + 1);
var v69 = v12[v68];
var v70 = __assert(v69, null);
var v417 = null;
var v423 = v417();
var v73 = v12[v423];
var v74 = __assert(v73, null);
var v76 = (v5 + v5);
var v77 = v12[v76];
var v78 = __assert(v77, null);
try {
    var v80 = () => {
        var v196 = 0;
        var v100 = 0;
        for (; (v12[v100] = 42); (v100++)) {
            var v197 = (++v196);
            var v199 = (v196 > 1000);
            if (v199) {
                break;
            }
            var v104 = (v12[v100] = 42);
        }
        var v82 = Number;
        var v83 = v82.MAX_SAFE_INTEGER;
        var v84 = (new ArrayBuffer(v83));
        return v84;
    };
    var v556 = 0;
    var v550 = 0;
    for (; (v12[v550] = 42); (v550++)) {
        var v557 = (++v556);
        var v559 = (v556 > 1000);
        if (v559) {
            break;
        }
        var v780 = 0;
        var v701 = 0;
        for (; (v12[v701] = 42); (v701++)) {
            var v781 = (++v780);
            var v783 = (v780 > 1000);
            if (v783) {
                break;
            }
            var v553 = (v12[v550] = 42);
            var v708 = (++v5);
            var v710 = (v5 > 1000);
            if (v710) {
                break;
            }
            var v704 = (v12[v701] = 42);
        }
    }
    var v86 = v80();
}
catch (__e79) {
}
