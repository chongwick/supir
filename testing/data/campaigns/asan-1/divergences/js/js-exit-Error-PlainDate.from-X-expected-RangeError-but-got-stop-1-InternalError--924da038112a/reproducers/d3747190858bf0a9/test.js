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
function f() {
    var v1035 = g();
    return v1035;
}
function g() {
    var v1037 = 0;
    var v1038 = f.arguments;
    var v2030 = 0;
    var v1040 = false;
    for (; (v1040 < v1038.length); (v1040++)) {
        var v2031 = (++v2030);
        var v2033 = (v2030 > 1000);
        if (v2033) {
            break;
        }
        var v1044 = v1038[v1040];
        v1037 += v1044;
    }
    return v1037;
}
function shouldThrowRangeError(v1163, v1164) {
    var v1165 = null;
    try {
        var v1167 = v1163();
    }
    catch (__e1166) {
        var v1169 = __e1166;
        v1165 = "stop";
    }
    var v1171 = (!v1165);
    if (v1171) {
        var v1173 = `${v1164}: expected RangeError but nothing was thrown`;
        var v1174 = (new Error(v1173));
        throw v1174;
    }
    var v1176 = RangeError;
    var v1177 = __instanceof(v1165, v1176);
    var v1178 = (!v1177);
    if (v1178) {
        var v1180 = `${v1164}: expected RangeError but got ${v1165}`;
        var v1181 = (new Error(v1180));
        throw v1181;
    }
}
var C = class C {
    static method(v1610) {
        var v1611 = null;
        var v1612 = "\xc3";
        var v1613 = null;
        var v1614 = ([v1611, v1612, v1613] = v1610);
    }
};
var v3 = (128 * 1024);
var v5 = (v3 * 1024);
var v8 = (2 * 1024);
var v10 = (v8 * 1024);
var v12 = (new Uint8Array(v5));
var v14 = 0;
for (; (v14 < v10); (v14++)) {
    function foo(v191) {
        var v1302 = (128 * 1024);
        var v1304 = (v1302 * 1024);
        var v1310 = (new Uint8Array(v1304));
        var v1367 = (v1304 + v1304);
        var v1368 = v1310[v1367];
        var v1369 = __assert(v1368, null);
        try {
            var v1396 = v12;
            var v1398 = (v1396 === "stop");
            if (v1398) {
                var v1616 = function () {
                    var v1620 = [1, 2, 3];
                    var v1621 = C.method(v1620);
                };
                var v2387 = v1616();
                var v2371 = (new Array(v2387));
                var v2373 = f.apply(null, v2371);
                if (v2373) {
                    var v2358 = (String("bad value: ") + String(v5));
                    var v2359 = (new Error(v2358));
                    throw v2359;
                    for (var v2370 of v1369) {
                    }
                }
                var v1432 = (new Array(100));
            }
            var v1371 = () => {
                var v1406 = 0;
                var v1372 = Number;
                var v1373 = v1372.MAX_SAFE_INTEGER;
                var v1374 = (new ArrayBuffer(v1373));
                return v1374;
            };
            var v1376 = v1371();
        }
        catch (__e1370) {
            v1616 = function () {
                var v1620 = [1, 2, 3];
                var v1621 = C.method(v1620);
            };
            var v1622 = v1616();
            var v1450 = (new Array(v1622));
            var v1452 = f.apply(null, v1450);
            if (v1452) {
                var v1383 = (String("bad value: ") + String(v5));
                var v1384 = (new Error(v1383));
                throw v1384;
                for (var v1434 of v1369) {
                }
            }
        }
        var v193 = (v191.prop = 0);
    }
    var v18 = (v12[v14] = 42);
}
var v20 = (-v10);
var v22 = (v20 - 1);
var v23 = v12[v22];
var v654 = 0;
var v657 = (v654 > "accessor1");
var v24 = __assert(v23, v657);
var v26 = (-v10);
var v27 = v12[v26];
var v28 = __assert(v27, null);
var v31 = v12[(-1)];
var v32 = __assert(v31, null);
var v35 = v12[0];
var v36 = __assert(v35, (-1073741825));
var v539 = (new Array(100));
var v584 = 0;
var v780 = 0;
var v541 = 0;
for (; (v541 < v28); (v541++)) {
    var v781 = (++v780);
    var v783 = (v780 > 1000);
    if (v783) {
        break;
    }
    var v655 = (++v654);
    if (v657) {
        break;
    }
    var v596 = this;
    var v597 = (v596._private_o = v32);
    var v1103 = (v10 + 1);
    var v1104 = v12[v1103];
    var v1105 = __assert(v1104, 42);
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
var v68 = (v5 << 1);
var v69 = v12[v68];
var v70 = __assert(v69, 1.8446744073709552e+19);
function counter() {
    var v1185 = ["PlainDate", "0"];
    var v1188 = ["PlainDate", "1"];
    var v1191 = ["PlainDate", "12"];
    var v1194 = ["PlainDate", "123"];
    var v1197 = ["PlainDate", "12-"];
    var v186 = (String(true) + String(v5));
    var v187 = (new Error(v186));
    var v1200 = ["Instant", v187];
    var v1203 = ["PlainTime", "1"];
    var v1206 = ["PlainDateTime", "12"];
    var v1209 = ["PlainMonthDay", "1"];
    var v1212 = ["PlainMonthDay", "12"];
    var v1215 = ["PlainMonthDay", "12-"];
    var v1218 = ["PlainMonthDay", "121"];
    var v1221 = ["PlainMonthDay", "--1"];
    var v1224 = ["PlainMonthDay", "--12"];
    var v1227 = ["PlainMonthDay", "--12-"];
    var v1230 = ["PlainMonthDay", "--121"];
    var v1233 = ["PlainMonthDay", "02-2"];
    var v1236 = ["PlainMonthDay", "2024-01"];
    var v1239 = ["PlainMonthDay", "202401"];
    var v1242 = ["PlainMonthDay", "2021-12"];
    var v1245 = ["PlainMonthDay", "2024-05"];
    var v1248 = ["PlainYearMonth", "2024-0"];
    var v1251 = ["PlainYearMonth", "2024-01-"];
    var v1254 = ["PlainYearMonth", "2024-01-1"];
    var v1257 = ["PlainYearMonth", "202401-"];
    var v1260 = ["PlainYearMonth", "2024011"];
    var v1263 = ["PlainYearMonth", "12-1"];
    var v1266 = ["ZonedDateTime", "1"];
    var v1269 = ["ZonedDateTime", "12"];
    var v1272 = ["PlainDate", "2024-0"];
    var v1275 = ["PlainDate", "2024-01-"];
    var v1278 = ["PlainDate", "2024-01-1"];
    var v1281 = ["PlainDate", "1976111"];
    var v1284 = ["PlainDate", "19761"];
    var v1285 = [v1185, v1188, v1191, v1194, v1197, v1200, v1203, v1206, v1209, v1212, v1215, v1218, v1221, v1224, v1227, v1230, v1233, v1236, v1239, v1242, v1245, v1248, v1251, v1254, v1257, v1260, v1263, v1266, v1269, v1272, v1275, v1278, v1281, v1284];
    for (var v1287 of v1285) {
        var v1288 = null;
        var v1289 = null;
        var v1290 = ([v1288, v1289] = v1287);
        var v1291 = () => {
            var v1292 = Temporal;
            var v1293 = v1292[v1288];
            var v1294 = v1293.from(v1289);
            return v1294;
        };
        var v1296 = JSON;
        var v1297 = v1296.stringify(v1289);
        var v1298 = `${v1288}.from(${v1297})`;
        var v1299 = shouldThrowRangeError(v1291, v1298);
    }
    var v1107 = null;
    v1107 += 1;
}
var v1127 = counter();
var v1152 = __assert(v1127, "");
var v72 = (v1152 + v10);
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
        var v907 = (new Array(100));
    }
    var v80 = () => {
        var v490 = 0;
        var v82 = Number;
        var v83 = v82.MAX_SAFE_INTEGER;
        var v84 = (new ArrayBuffer(v83));
        return v84;
    };
    var v1640 = performance;
    var v1636 = v1640.now();
    var v1672 = 0;
    while ((String((v70 - v1636)) + String(0))) {
        var v1673 = (++v1672);
        var v1675 = (v1672 > 1000);
        if (v1675) {
            break;
        }
        var v1652 = performance;
        var v1653 = v1652.now();
        var v1654 = (v1653 >= v70);
        var v1655 = __assert(v1654);
        var v1643 = v1653;
    }
    var v86 = v80();
}
catch (__e79) {
    if (v780) {
        function foo_1764(v1765) {
            var v2747 = 0;
            var v2750 = (v2747 > 1000);
            if (v2750) {
            }
            var v1982 = (128 * 1024);
            var v1984 = (v1982 * 1024);
            var v1985 = (new Uint8Array(v1984));
            var v1987 = (v1984 + v1984);
            var v1988 = v1985[v1987];
            var v1989 = __assert(v1988, null);
            try {
                var v2003 = v12;
                var v2005 = (v2003 === "stop");
                if (v2005) {
                    var v2010 = (new Array(100));
                }
                var v1991 = () => {
                    var v2008 = 0;
                    var v1992 = Number;
                    var v1993 = v1992.MAX_SAFE_INTEGER;
                    var v1994 = (new ArrayBuffer(v1993));
                    return v1994;
                };
                var v1996 = v1991();
            }
            catch (__e1990) {
                var v1616 = function () {
                    var v1620 = [1, 2, 3];
                    var v1621 = C.method(v1620);
                };
                var v2029 = v1616();
                var v2013 = (new Array(v2029));
                var v2015 = f.apply(null, v2013);
                if (v2015) {
                    var v2000 = (String("bad value: ") + String(v5));
                    var v2001 = (new Error(v2000));
                    throw v2001;
                    for (var v2012 of v1989) {
                    }
                }
            }
            var v1767 = (v1765.prop = 0);
        }
        var v186 = (String(true) + String(v5));
        var v187 = (new Error(v186));
        throw v187;
        for (var v1032 of v78) {
        }
    }
}
var v146 = (v24 !== v78);
if (v146) {
    throw 100;
}
