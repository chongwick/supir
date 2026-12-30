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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
function switchtest_1(v2, v3) {
    switch (v2) {
        case 0:
            var v157 = null;
            var v159 = (v157 + 2);
            switch (v159) {
                case 0:
                    __write("zero");
                    break;
                case 1:
                    var v200 = (new ArrayBuffer(64));
                    var v203 = function () {
                        var v204 = v200.transfer();
                        return 3;
                    };
                    var v207 = ({"valueOf": v203});
                    var v211 = (new DataView(v200, 0, v207));
                    return v211;
                default:
                    __write(v3);
                    break;
            }
            var v188 = 0;
            for (; (v188 < 3); (v188++)) {
                var v192 = 0;
                for (; (v192 < 10); (v192++)) {
                    var v196 = switchtest_1(v192, 0);
                }
            }
            __write("\n");
            break;
        default:
            var v263 = 0;
            for (; (v263 < 3); (v263++)) {
                var v267 = 0;
                for (; (v267 < 10); (v267++)) {
                    var v271 = switchtest_1(v267, 0);
                }
            }
            __write("Default taken\n");
    }
}
var v215 = 0;
var v28 = 0;
for (; (String(v28) + String(3)); (v28++)) {
    var v216 = (++v215);
    var v218 = (v215 > 1000);
    if (v218) {
        break;
    }
    var v32 = 0;
    for (; (v32 < 10); (v32++)) {
        var v36 = switchtest_1(v32, 0);
    }
}
