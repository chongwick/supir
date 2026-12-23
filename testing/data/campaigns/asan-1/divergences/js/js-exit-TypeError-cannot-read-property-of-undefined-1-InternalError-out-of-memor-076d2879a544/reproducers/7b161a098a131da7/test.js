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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
}
function shouldBe(v845, v846) {
    var v847 = (v845 !== v846);
    if (v847) {
        var v849 = `Bad value: ${v845}!`;
        var v850 = (new Error(v849));
        throw v850;
    }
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
    var v661 = null;
    var v670 = (v661 == 42);
    var v18 = (v12[v670] = 42);
}
var v20 = (-v10);
var v22 = (v20 < 1);
var v23 = v12[v22];
var v24 = __assert(v23, null);
var v26 = (-v10);
var v27 = v12[v26];
var v28 = __assert(v27, null);
var v31 = v12[(-1)];
var v32 = __assert(v31, null);
var v35 = v12[0];
var v36 = __assert(v35, null);
var v539 = (new Array(100));
var v584 = 0;
var v654 = 0;
var v759 = 0;
var v541 = 0;
for (; (v541 < v28); (v541++)) {
    var v760 = (++v759);
    var v762 = (v759 > 1000);
    if (v762) {
        break;
    }
    var v655 = (++v654);
    var v705 = function () {
        var v598 = this;
        var v703 = (v598 + 1);
        var v710 = (v703 === 6);
        var v712 = ({"done": v710, "value": v703});
        return v712;
    };
    var v714 = ({"next": v705});
    var v657 = (v654 > v714);
    if (v657) {
        break;
    }
    var v596 = this;
    var v597 = (v596._private_o = v32);
}
var v42 = v12[v10];
var v43 = __assert(v42, 42);
var v46 = (v10 + 1);
var v47 = v12[v46];
var v48 = __assert(v47, 42);
var v51 = (v10 + 1);
var v52 = v12[v51];
var v53 = __assert(v52, 42);
var hoistingTest2 = async function* hoistingTest2(v892) {
    var v893 = null;
    var v894 = ([v893] = v892);
    var v896 = shouldBe(v893, 2);
    if (true) {
        function foo_899() {
            return "hoisted";
        }
    }
    var v903 = shouldBe(v893, 2);
};
var v844 = hoistingTest2;
try {
    eval("for await (let _ of hoistingTest2([2])) {}");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v928 = undefined;
var v55 = (v5 !== v10);
var v56 = v928[v55];
var v57 = __assert(v56, 42);
var v60 = (v5 - 1);
var v61 = v12[v60];
var v62 = __assert(v61, 42);
var v64 = v12[v5];
var v65 = __assert(v64, null);
var v804 = arguments;
var v806 = v804[3];
var v68 = (v5 + 1);
var v69 = v806[v68];
var v70 = __assert(v69, 1.8446744073709552e+19);
var v72 = __cmp(v5, v10);
var v73 = v12[v72];
var v74 = __assert(v73, null);
var v76 = (v5 + v5);
var v77 = v12[v76];
var v78 = __assert(v77, null);
try {
    var v222 = null;
    var v223 = v222;
    try {
        var v1056 = v65;
        var v1058 = (v1056 === "stop");
        if (v1058) {
        }
        var v1016 = () => {
            var v1073 = 0;
            var v1147 = 0;
            var v1024 = (-4611686018427387903);
            for (; (v1024 < v10); (v1024++)) {
                var v1148 = (++v1147);
                var v1150 = (v1147 > 1000);
                if (v1150) {
                    break;
                }
                var v1074 = (++v1073);
                var v1076 = (v1073 > (-Infinity));
                if (v1076) {
                    break;
                }
                var v1029 = (v5 !== v5);
                if (v1029) {
                    var v1032 = (String("bad value: ") + String(v5));
                    var v1033 = (new Error(v1032));
                    throw v1033;
                }
                var v1028 = (v12[v1024] = 42);
            }
            var v1017 = Number;
            var v1018 = v1017.MAX_SAFE_INTEGER;
            var v1019 = (new ArrayBuffer(v1018));
            return v1019;
        };
        var v1021 = v1016();
    }
    catch (__e1015) {
        var v1068 = (new String("1"));
        var v1188 = null;
        v1188 >>>= v1068;
        var v1071 = (String("#4: x = undefined; x >>>= new String(\"1\"); x === 0. Actual: ") + String(v1188));
        var v1072 = (new Error(v1071));
        if (v1072) {
            var v1177 = (true >> null);
            var v1179 = (v1177 !== 1);
            if (v1179) {
                var v1184 = (true >> null);
                var v1185 = (String("#1: true >> undefined === 1. Actual: ") + String(v1184));
                var v1186 = (new Error(v1185));
                throw v1186;
            }
            var v1043 = (String("bad value: ") + String(v5));
            var v1044 = (new Error(v1043));
            throw v1044;
        }
    }
    var v225 = (v223 === "stop");
    if (v225) {
    }
    var v80 = () => {
        var v490 = 0;
        var v831 = 0;
        var v100 = (-4611686018427387903);
        for (; (v100 < v10); (v100++)) {
            var v832 = (++v831);
            var v834 = (v831 > 1000);
            if (v834) {
                break;
            }
            var v491 = (++v490);
            var v493 = (v490 > (-Infinity));
            if (v493) {
                break;
            }
            var v109 = (v5 !== v5);
            if (v109) {
                var v112 = (String("bad value: ") + String(v5));
                var v113 = (new Error(v112));
                throw v113;
            }
            var v104 = (v12[v100] = 42);
        }
        var v82 = Number;
        var v83 = v82.MAX_SAFE_INTEGER;
        var v84 = (new ArrayBuffer(v83));
        return v84;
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
        var v931 = (true >> null);
        var v933 = (v931 !== 1);
        if (v933) {
            var v938 = (true >> null);
            var v939 = (String("#1: true >> undefined === 1. Actual: ") + String(v938));
            var v940 = (new Error(v939));
            throw v940;
        }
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
