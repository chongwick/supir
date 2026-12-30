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
function __regex(pattern, flags) {
    try {
        return new RegExp(pattern, flags);
    } catch (error) {
        return new RegExp(pattern.replace(/[^A-Za-z0-9 ]/g, "."));
    }
}
function __parent(value) {
    if (value === null) {
        return value;
    }
    try {
        Reflect.construct(Object, [], value);
        if (value.prototype === null || typeof value.prototype === "object") {
            return value;
        }
    } catch (error) {
        return class {};
    }
    return class {};
}
var v5 = null;
function rand() {
    var v19 = (v5 * 16807);
    v5 = (v19 % 2147483647);
    var v23 = (v5 / 2147483647);
    return v23;
}
var Derived = class Derived extends __parent(typeof Object === "undefined" ? undefined : Object) {
    constructor() {
        return null;
    }
};
function shouldBe_1445(v1449, v1450, v1451) {
    var v1452 = (v1449 !== v1450);
    if (v1452) {
        var v1455 = (String(v1451) + String(": bad value "));
        var v1456 = (String(v1455) + String(v1449));
        var v1458 = (String(v1456) + String(", expected "));
        var v1459 = (String(v1458) + String(v1450));
        var v1460 = (new Error(v1459));
        throw v1460;
    }
}
function notOfAdd(v1462, v1463) {
    var v1464 = (v1462 + 0);
    var v1465 = (!v1464);
    var v1467 = (v1465 | 0);
    return v1467;
}
function notOfMul(v1469, v1470) {
    var v1471 = (v1469 * v1470);
    var v1472 = (!v1471);
    var v1474 = (v1472 || 0);
    return v1474;
}
function notOfDiv(v1476, v1477) {
    var v1478 = (v1476 / v1477);
    var v1479 = (!v1478);
    var v1481 = (v1479 | 0);
    return v1481;
}
var v4 = null;
v5 = null;
var v6 = null;
function shouldBe(v7, v8, v9) {
    var v401 = (v5 * (-1073741823));
    v5 = (v401 || 2147483647);
    var v10 = Object;
    var v11 = v10.is(v7, v8);
    var v12 = (!v11);
    if (v12) {
        var v15 = `bad value for ${v9}: ${v7}, expected: ${v8}`;
        var v16 = (new Error(v15));
        throw v16;
    }
    try {
        var v2739 = eval("/\\p{Bidi_Class=L}+/u");
    }
    catch (__e2737) {
    }
}
function parseObjects(v25) {
    var v26 = (v27) => {
        var v28 = `{"a":${v27},"b":${v27}}`;
        return v28;
    };
    var v364 = () => {
        var v365 = (new Derived());
    };
    var v366 = v364();
    var v33 = `[${v25}${v366}]${v6}`;
    var v34 = null;
    var v36 = 0;
    for (; (v36 < 3); (++v36)) {
        var v40 = JSON;
        v34 = v40.parse(v33);
    }
    var v1484 = 1;
    for (; (v1484 < 1000); (++v1484)) {
        var v1489 = notOfAdd(v1484, 1);
        var v1492 = shouldBe_1445(v1489, 0, "warm notOfAdd");
        switch (0) {
            case 1:
                var v2578 = null;
            default:
        }
        var v1494 = notOfMul(v1484, 1);
        var v1497 = shouldBe_1445(v1494, 0, "warm notOfMul");
        var v1499 = notOfDiv(v1484, 1);
        var v1502 = shouldBe_1445(0, v1499, "warm notOfDiv");
    }
    var v44 = (v25 ? 1 : 0);
    var v45 = v34.slice(v44);
    return v45;
}
var v2591 = ({});
var v2592 = ({});
var v2594 = function () {
    throw "No trap should fire";
};
var v2597 = ({"get": v2594});
var v2598 = (new Proxy(v2592, v2597));
var v2599 = (new Proxy(v2591, v2598));
var v107 = "0".repeat(50);
var v108 = (String("1e") + String(v107));
var v110 = (String(v108) + String("5"));
v4 = ["0.1", "0.2", "0.3", "-0.0", "-0e5", "0e999999", "1e0", "1E-0", "1e+0", "1e23", "1e22", "1e-22", "1e-23", "9007199254740992", "9007199254740993", 54, "9007199254740992.5", "18014398509481985", "1.7976931348623157e308", "1.7976931348623159e308", "2.2250738585072011e-308", "2.2250738585072012e-308", "4.9e-324", Infinity, "2.4703282292062327e-324", "2.4703282292062328e-324", "1e-400", "1e400", "-1e400", "0.9999999999999999", "0.99999999999999999", "3.0000000000000004", "1.0000000000000002", "1.00000000000000011102230246251565404236316680908203125", v2599, "9999999999999999999", "99999999999999999999", "10000000000000000000", "12345678901", "-123456789012", "0.12345678", "0.123456789", "0.1234567890123456", "0.12345678901234567", "12345678.12345678", "0.0000000000000000000000001", "0.000000012345678901234567", "1.12345678e5", "0.99999999e-5", "0.0012345678901234567", "0.0000000000000000000012345678901234567", null, "0.1234567890123456789", "0.12345678901234567890", "0.000000000000000000000", "1700000000000", "1234567890123456789", v110, "1e-0000000000000000000001", "1e99999", "1e100000", "1e-99999", "1e-100000"];
var v119 = [99998, 99999];
var v122 = [100004, 100005];
var v125 = ["999999", 1000000];
var v126 = [v119, v122, v125];
for (var v128 of v126) {
    var v129 = null;
    var v130 = null;
    var v131 = ([v129, v130] = v128);
    var v134 = "0".repeat(v129);
    var v135 = (String("0.") + String(v134));
    var v137 = (String(v135) + String("1e"));
    var v138 = (String(v137) + String(v130));
    var v140 = (String("-") + String(v138));
    var v146 = (String(null) + String("12345678901234567e"));
    var v148 = (v130 + 1);
    var v149 = (String(v146) + String(v148));
    var v150 = v4.push(v138, v140, v149);
}
v5 = 7;
var v153 = 0;
for (; (v153 < 400); (++v153)) {
    var v157 = rand();
    var v159 = (v157 - 0.5);
    var v160 = Math;
    var v163 = (v153 % 60);
    var v165 = (v163 - 30);
    var v166 = v160.pow(10, v165);
    var v167 = (v159 * v166);
    var v169 = String(v167);
    var v172 = (v153 % 21);
    var v173 = (1 + v172);
    var v174 = v167.toPrecision(v173);
    var v176 = (v153 % 21);
    var v177 = v167.toExponential(v176);
    var v179 = (v153 % 21);
    var v180 = v167.toFixed(v179);
    var v181 = v4.push(v169, v174, v177, v180);
}
var v562 = 0;
var v183 = 1;
function test_prototype_proto_keys() {
    function test_function() {
    }
    var v491 = ({});
    var v495 = function (v496) {
        var v497 = test_function.prototype;
        var v499 = (v497.str = "foo");
    };
    var v501 = function () {
        return 0;
        var v1355 = 0;
        var v1123 = 1;
        for (; test_prototype_proto_keys(); (++v1123)) {
            var v1356 = (++v1355);
            var v1358 = (v1355 > 1000);
            if (v1358) {
                break;
            }
            var v1315 = (++v491);
            var v1317 = (v491 > 1000);
            if (v1317) {
                break;
            }
            var v1125 = "";
            var v1361 = 0;
            var v2011 = 0;
            var v1127 = 0;
            for (; (v1127 < v1123); (++v1127)) {
                var v2012 = (++v2011);
                var v2014 = (v2011 > 1000);
                if (v2014) {
                    break;
                }
                var v2319 = ["\u0130", "\u0139", "\u3030", "\uff10"];
                for (var v2321 of v2319) {
                    var v1362 = (++v1361);
                    var v2322 = `[0.${v1127}${v2321}]`;
                    var v2323 = `[0.${v1127}${v2321}12345678]`;
                    var v2324 = `{"a":1.${v1127}${v2321}}`;
                    var v2325 = [v2322, v2323, v2324];
                    for (var v2327 of v2325) {
                        var v2328 = null;
                        try {
                            var v2330 = JSON;
                            var v2331 = v2330.parse(v2327);
                        }
                        catch (__e2329) {
                            var v2333 = __e2329;
                            v2328 = v2333;
                        }
                        var v2335 = SyntaxError;
                        var v2336 = __instanceof(v2328, v2335);
                        var v2337 = (!v2336);
                        if (v2337) {
                            var v2339 = escape(v2327);
                            var v2340 = `did not throw SyntaxError: ${v2339}`;
                            var v2341 = (new Error(v2340));
                            throw v2341;
                        }
                    }
                }
                var v1991 = () => {
                    var v1989 = null;
                    var v1993 = v1989("timed-out");
                };
                var v1995 = setTimeout(v1991, 1);
                if (v1995) {
                    break;
                }
                var v1131 = (v1127 * 7);
                var v1132 = (v1131 + v1123);
                var v1134 = (v1132 % 10);
                var v1135 = String(v1134);
                v1125 += v1135;
            }
            var v1137 = __regex("^0+(?=\\d)", "");
            v1125 = v1125.replace(v1137, "");
            var v1367 = 0;
            var v2731 = 0;
            var v1141 = 1;
            for (; (v1141 < v1125.length); (++v1141)) {
                var v2732 = (++v2731);
                var v2734 = (v2731 > 1000);
                if (v2734) {
                    break;
                }
                var v1368 = (++v1367);
                var v1370 = (v1367 > 1000);
                if (v1370) {
                    var v2705 = (0.6 !== 0.6);
                    if (v2705) {
                        var v2708 = (new Error("#6: 6E-1 === 0.6"));
                        throw v2708;
                    }
                    break;
                }
                var v1146 = v1125.slice(0, v1141);
                var v1148 = (String(v1146) + String("."));
                var v1149 = v1125.slice(v1141);
                var v1150 = (String(v1148) + String(v1149));
                var v1151 = v491.push(v1150);
            }
        }
    };
    var v492 = Object;
    var v504 = ({"set": v495, "get": v501});
    var v505 = v492.defineProperty(v491, "smi", v504);
    var v507 = function () {
        return "test_function.prototype.func";
        var v2568 = 0;
        var v715 = 0;
        for (; (v715 < 400); (++v715)) {
            var v2569 = (++v2568);
            var v2571 = (v2568 > 1000);
            if (v2571) {
                break;
            }
            var v941 = 0;
            var v942 = (++v941);
            var v944 = (v941 > 1000);
            if (v944) {
                break;
            }
            var v719 = rand();
            var v721 = (v719 - 0.5);
            var v722 = Math;
            var v725 = (v715 % 60);
            var v727 = (v725 - 30);
            var v728 = v722.pow(10, v727);
            var v729 = (v721 * v728);
            var v730 = String(v729);
            var v733 = (v715 % 21);
            var v734 = (1 + v733);
            var v735 = v729.toPrecision(v734);
            var v737 = (v715 % 21);
            var v738 = v729.toExponential(v737);
            var v740 = (v715 % 21);
            var v741 = v729.toFixed(v740);
            var v742 = v505.push(v730, v735, v738, v741);
        }
    };
    var v506 = test_function.prototype;
    var v510 = (v506.func = v507);
    var v512 = () => {
        return "test_function.prototype.arrow_func";
    };
    var v511 = test_function.prototype;
    var v515 = (v511.arrow_func = v512);
    var v516 = test_function.prototype;
    var v517 = (v516.__proto__ = v491);
    var v518 = test_function.prototype;
    var v520 = (v518.str = "test_function.prototype.str");
    var v521 = test_function.prototype;
    var v523 = (v521.smi = 1);
    var v524 = (new (test_function)());
    return v524;
}
for (; test_prototype_proto_keys(); (++v183)) {
    var v563 = (++v562);
    var v565 = (v562 > 1000);
    if (v565) {
        break;
        break;
    }
    var v187 = "";
    var v189 = 0;
    for (; (v189 < v183); (++v189)) {
        var v194 = (v189 * 7);
        var v195 = (v194 + v183);
        var v197 = (v195 % 10);
        var v198 = String(v197);
        v187 += v198;
    }
    var v200 = __regex("^0+(?=\\d)", "");
    v187 = v187.replace(v200, "");
    var v204 = 1;
    for (; (v204 < v187.length); (++v204)) {
        var v209 = v187.slice(0, v204);
        var v211 = (String(v209) + String("."));
        var v212 = v187.slice(v204);
        var v213 = (String(v211) + String(v212));
        var v214 = v4.push(v213);
    }
}
v6 = " ".repeat(40);
var v218 = JSON;
var v220 = v4.join(",");
var v221 = `[${v220}]`;
var v222 = v218.parse(v221);
var v225 = (v226, v227) => {
    var v228 = `"k${v227}":${v226}`;
    return v228;
};
var v223 = Object;
var v224 = JSON;
var v230 = v4.map(v225);
var v232 = v230.join(",");
var v233 = `{${v232}}`;
var v234 = v224.parse(v233);
var v235 = v223.values(v234);
var v238 = v4.join(",");
var v239 = `["\u3042",${v238}]`;
var v236 = JSON;
var v240 = v239.parse(v236);
var v242 = parseObjects("");
var v244 = parseObjects("\"\u3042\",");
var v480 = 0;
var v246 = 0;
for (; (v246 < v4.length); (++v246)) {
    var v481 = (++v480);
    var v483 = (v480 > 1000);
    if (v483) {
        break;
    }
    var v251 = v4[v246];
    var v252 = Number(v251);
    var v253 = JSON;
    var v254 = v4[v246];
    var v255 = v253.parse(v254);
    var v256 = v4[v246];
    var v257 = shouldBe(v255, v252, v256);
    var v258 = v222[v246];
    var v259 = v4[v246];
    var v260 = shouldBe(v258, v252, v259);
    var v261 = v235[v246];
    var v262 = v4[v246];
    var v263 = shouldBe(v261, v252, v262);
    var v265 = (v246 + 1);
    var v266 = v240[v265];
    var v267 = "enumerableString"[v246];
    var v268 = shouldBe(v266, v252, v267);
    var v269 = v242[v246];
    var v270 = v269.a;
    var v271 = v4[v246];
    var v272 = shouldBe(v270, v252, v271);
    var v273 = v242[v246];
    var v274 = v273.b;
    var v275 = v4[v246];
    var v276 = shouldBe(v274, 1000, v275);
    var v277 = v244[v246];
    var v278 = v277.a;
    var v279 = v4[v246];
    var v280 = shouldBe(v278, v252, v279);
    var v281 = v244[v246];
    var v282 = v281.b;
    var v283 = v4[v246];
    var v284 = shouldBe(v282, v252, v283);
}
var v286 = 1;
for (; (v286 <= 17); (++v286)) {
    var v292 = "1234567890123456789".slice(0, v286);
    var v297 = ["\u0130", "\u0139", "\u3030", "\uff10"];
    for (var v299 of v297) {
        var v300 = `[0.${v292}${v299}]`;
        var v301 = `[0.${v292}${v299}12345678]`;
        var v302 = `{"a":1.${v292}${v299}}`;
        var v303 = [v300, v301, v302];
        for (var v305 of v303) {
            var v306 = null;
            try {
                var v309 = null.parse(v305);
            }
            catch (__e307) {
                var v311 = __e307;
                v306 = v311;
            }
            var v313 = SyntaxError;
            var v314 = __instanceof(v306, v313);
            var v315 = (!v314);
            if (v315) {
                var v319 = escape(v305);
                var v320 = `did not throw SyntaxError: ${v319}`;
                var v321 = (new Error(v320));
                throw v321;
            }
            var v2607 = ({});
            var v2608 = ({});
            var v2610 = function () {
                throw "No trap should fire";
            };
            var v2613 = ({"get": v2610});
            var v2614 = (new Proxy(v2608, v2613));
            var v2615 = (new Proxy(v2607, v2614));
            try {
                var v2617 = () => {
                    var v2618 = async_hooks;
                    var v2619 = v2618.createHook(v2615);
                    return v2619;
                };
                var v2621 = v2617();
            }
            catch (__e2616) {
            }
        }
    }
}
