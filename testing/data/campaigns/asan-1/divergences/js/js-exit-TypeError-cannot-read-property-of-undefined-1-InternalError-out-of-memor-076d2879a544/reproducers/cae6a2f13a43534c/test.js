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
function shouldBe(v845, v846) {
    var v847 = (v845 !== v846);
    if (v847) {
        var v1135 = arguments;
        for (var v1137 in v1135) {
            function TestFail(v1209, v1210) {
                var v1212 = (String(v1209) + String("x"));
                var v1214 = (String(v1210) + String("x"));
                var v1216 = (String(v1209) + String("|"));
                var v1218 = (String(v1210) + String("x|"));
                var v1219 = (v1218 + v1216);
                var v1220 = (v1219 + v1209);
                var v1222 = (String(v1220) + String("cat"));
                var v1224 = (new RegExp(v1222, "i"));
                var v1225 = v1224.exec(v1212);
                var v1227 = (String(v1225) + String(""));
                var v1228 = __assert(v1227, v1209);
                var v1229 = (v1218 + v1216);
                var v1230 = (v1229 + v1209);
                var v1232 = (String(v1230) + String("cat"));
                var v1234 = (new RegExp(v1232, "i"));
                var v1235 = v1234.exec(v1214);
                var v1237 = (String(v1235) + String(""));
                var v1238 = __assert(v1237, v1214);
                var v1239 = (v1216 + v1218);
                var v1240 = (v1239 + v1209);
                var v1242 = (String(v1240) + String("cat"));
                var v1244 = (new RegExp(v1242, "i"));
                var v1245 = v1244.exec(v1212);
                var v1247 = (String(v1245) + String(""));
                var v1248 = __assert(v1247, v1209);
                var v1249 = (v1216 + v1218);
                var v1250 = (v1249 + v1209);
                var v1252 = (String(v1250) + String("cat"));
                var v1254 = (new RegExp(v1252, "i"));
                var v1255 = v1254.exec(v1214);
                var v1257 = (String(v1255) + String(""));
                var v1258 = __assert(v1257, v1214);
            }
            var v1139 = (v1137 === "callee");
            if (v1139) {
                return false;
            }
        }
        return true;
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
        var v831 = 0;
        var v1325 = 0;
        var v100 = (-4611686018427387903);
        for (; (v100 < v10); (v100++)) {
            var v1326 = (++v1325);
            var v1328 = (v1325 > 1000);
            if (v1328) {
                break;
            }
            var v832 = (v831--);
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
        var v1375 = (new Error("#2: arguments object don't exists"));
        var v83 = v1375.MAX_SAFE_INTEGER;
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
