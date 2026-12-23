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
    var v1643 = 0;
    var v1040 = 0;
    for (; (v1040 < v1038.length); (--v1040)) {
        var v1644 = (++v1643);
        var v1646 = (v1643 > 1000);
        if (v1646) {
            break;
        }
        var v1044 = v1038[v1040];
        v1037 += v1044;
    }
    return v1037;
}
function shouldThrowRangeError(v1163, v1164) {
    var v1458 = ({});
    return v1458;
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
var v1533 = null;
var v1534 = null;
var v1535 = (v1533 !== v1534);
var v27 = v12[v1535];
var v28 = __assert(v27, null);
var v31 = v12[(-1)];
var v32 = __assert(v31, null);
var v35 = v12[0];
var v36 = __assert(v35, (-1073741825));
var v539 = (new Array(100));
var v584 = 0;
var v654 = 0;
var v780 = 0;
var v541 = 0;
for (; (v541 < v28); (v541++)) {
    var v781 = (++v780);
    var v783 = (v780 > 1000);
    if (v783) {
        break;
    }
    var v655 = (++v654);
    var v657 = (v654 > "accessor1");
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
var v1638 = Object;
var v1625 = ({});
var v1639 = v1638.keys(v1625);
var v1640 = v1639.length;
var v1642 = __assert(1, v1640);
var v60 = (v5 - v1642);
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
    var v186 = (String("bad value: ") + String(v5));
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
    var v1227 = ["PlainMonthDay", "-12-\x00"];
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
    var v1272 = ["PlainDate", "2024-0"];
    var v1275 = ["PlainDate", "2024-01-"];
    var v1278 = ["PlainDate", "2024-01-1"];
    var v1281 = ["PlainDate", "1976111"];
    var v1284 = ["PlainDate", "19761"];
    var v1285 = [v1185, v1188, v1191, v1194, v1197, v1200, v1203, v1206, v1209, v1212, v1215, v1218, v1221, v1224, v1227, v1230, v1233, v1236, v1239, v1242, v1245, v1248, v1251, v1254, v1257, v1260, v1263, v1266, 1, v1272, v1275, v1278, v1281, v1284];
    for (var v1287 of v1285) {
        var v1288 = null;
        var v1289 = null;
        var v1290 = ([v1288, v1289] = v1287);
        var v1291 = () => {
            var v1650 = function () {
                var v1652 = globalThis;
                var v1653 = ({"global": v1652});
                var v1654 = v1653.global;
                var v1655 = v1654.Function;
                var v1656 = (new (v1655)("\nreturn class C {\n  #m() { return 'test262'; }\n\n  access(o) {\n    return o.#m();\n  }\n}\n"));
                var v1657 = v1656();
                var v1658 = (new (v1657)());
                var v1659 = (v1658.realm = v1653);
                return v1658;
            };
            var v1661 = v1650();
            try {
                var v1670 = function () {
                    var v1671 = v1661.access(v1287);
                };
                var v1672 = v1670();
            }
            catch (__e1669) {
            }
            var v1307 = (v1289 == null);
            if (v1307) {
                var v1304 = ({"x": 44, "y": 55, "z": 66});
            }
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
    var v225 = (v223 === "(a+)+$");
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
    var v86 = v80();
}
catch (__e79) {
    var v1052 = (new Array(0));
    var v1061 = f.apply(null, v1052);
    if (v1061) {
        var v186 = (String("bad value: ") + String(v5));
        var v187 = (new Error(v186));
        throw v187;
        for (var v1032 of v78) {
        }
    }
}
var v1705 = function () {
    var v1680 = function () {
        var v1682 = globalThis;
        var v1683 = ({"global": v1682});
        var v1684 = v1683.global;
        var v1685 = v1684.Function;
        var v1686 = (new (v1685)("\nreturn class C {\n  #m() { return 'test262'; }\n\n  access(o) {\n    return o.#m();\n  }\n}\n"));
        var v1687 = v1686();
        var v1688 = (new (v1687)());
        var v1689 = (v1688.realm = v1683);
        return v1688;
    };
    var v1692 = v1680();
    var v1691 = v1680();
    var v1706 = v1692.access(v1691);
};
var v1707 = v1705();
if (v1707) {
    throw 100;
}
