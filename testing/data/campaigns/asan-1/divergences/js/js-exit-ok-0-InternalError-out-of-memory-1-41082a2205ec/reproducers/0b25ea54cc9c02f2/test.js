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
function callee(v613) {
    var v614 = ({});
}
var v3 = (128 * 1024);
var v5 = (v3 * 1024);
var v8 = (2 * 1024);
var v10 = (v8 * 1024);
var v12 = (new Uint8Array(v5));
var v14 = 0;
for (; (v14 < v10); (v14++)) {
    function foo(v191) {
        var v193 = (v191.prop = 0);
    }
    var v18 = (v12[v14] = 42);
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
var v539 = (new Array(100));
var v584 = 0;
var v541 = 0;
for (; (v541 < v28); (v541++)) {
    var v585 = (++v584);
    var v587 = (v584 > 1000);
    if (v587) {
        break;
    }
    var v39 = v12[1];
    var v40 = __assert(v39, 42);
    var v545 = String;
    var v548 = (v541 % 5);
    var v549 = (65 + v548);
    var v550 = v545.fromCharCode(v549);
    var v552 = ({"key": v550, "orig_idx": v541});
    var v553 = (v539[v541] = v552);
}
var v42 = v12[v10];
var v43 = __assert(v42, 42);
var v46 = (v10 + 1);
var v47 = v12[v46];
var v48 = __assert(v47, 42);
var v51 = (v10 + 1);
var v52 = v12[v51];
var v53 = __assert(v52, 42);
var v55 = (v5 !== v10);
var v56 = v12[v55];
var v57 = __assert(v56, 42);
var v60 = (v5 - 1);
var v61 = v12[v60];
var v62 = __assert(v61, 42);
var v64 = v12[v5];
var v65 = __assert(v64, false);
var v68 = (v5 + 1);
var v69 = v12[v68];
var v70 = __assert(v69, 1.8446744073709552e+19);
var v72 = (v5 + v10);
var v73 = v12[v72];
var v74 = __assert(v73, null);
var v76 = (v5 + v5);
var v77 = v12[v76];
var v78 = __assert(v77, null);
try {
    var v222 = null;
    var v223 = v222;
    var v225 = (v223 === "stop");
    if (v225) {
    }
    var v80 = () => {
        var v490 = 0;
        var v100 = (-4611686018427387903);
        for (; (v100 < v10); (v100++)) {
            var v491 = (++v490);
            var v493 = (v490 > 1000);
            if (v493) {
                break;
            }
            var v109 = (v5 !== v5);
            if (v109) {
                var v590 = 0;
                var v626 = 0;
                var v593 = [null];
                var v595 = (delete v593[0]);
                var v596 = v593;
                var v597 = null;
                var v598 = ([v597] = v596);
                var v600 = (v597 == null);
                if (v600) {
                    v597 = 23;
                }
                for (; callee(1); ) {
                    var v627 = (++v626);
                    var v629 = (v626 > 1000);
                    if (v629) {
                        break;
                    }
                    var v606 = __assert(v597, 23);
                    v590 += 1;
                }
                var v112 = (String("bad value: ") + String(v5));
                var v113 = (new Error(v112));
                throw v113;
            }
            var v104 = (v12[v100] = 42);
        }
    };
    var v86 = v80();
}
catch (__e79) {
    var v482 = (new String("1"));
    var v448 = null;
    v448 >>>= v482;
    var v488 = (String("#4: x = undefined; x >>>= new String(\"1\"); x === 0. Actual: ") + String(v448));
    var v489 = (new Error(v488));
    if (v489) {
        var v186 = (String("bad value: ") + String(v5));
        var v187 = (new Error(v186));
        throw v187;
    }
}
var v146 = (v24 !== v78);
if (v146) {
    var v149 = (String("bad value: ") + String(v24));
    var v150 = (new Error(v149));
    throw v150;
}
