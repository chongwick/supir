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
function __missing() {
    return null;
}
var v18 = null;
var v1 = 0;
var v10 = 0;
__L11: while (true) {
    var v53 = 0;
    var v57 = (v53++);
    var v13 = (v57 < 6);
    if (!v13) {
        break;
    }
    var v14 = (v10++);
    var v15 = 0;
    while ((v18 = (v15 < 4))) {
        var v25 = (v10 > 3);
        if (v25) {
            break __L11;
        }
        var v28 = (v15++);
        function* __proto___87(v89 = 5) {
            var v108 = null;
            var v91 = null;
            v108 = (v110) => {
                var v107 = 0;
                v107 += v110;
                var v113 = (v107 < 5);
                if (v113) {
                    var v115 = v108(v110);
                }
                return v107;
            };
            var v118 = v108(2);
            var v90 = (v89 <= v118);
            if (v90) {
                v91 = 1;
            }
            else {
                var v96 = (v89 - 1);
                var v18 = __proto___87(v96);
                v91 = (v89 * v18);
            }
            return v91;
        }
        var v45 = 0;
        var v51 = (v45++);
        var v101 = __proto___87(v51);
        var v103 = __assert(v101, 720);
        var v29 = (v10++);
        var v105 = (typeof strlen === "function" ? strlen : __missing)(v29);
        console.log(v105);
    }
    v29 = (v10++);
    __L54: while ((v53 < 6)) {
        var v58 = 0;
        while (true) {
            var v35 = (v36) => {
                var v38 = (v36 == 2);
                if (v38) {
                    return 0;
                }
                var v31 = 0;
                v31 += v36;
            };
            var v61 = (v35 < 4);
            if (!v61) {
                break;
            }
            var v63 = (v58 == 2);
            if (v63) {
                continue __L54;
            }
            else {
                var v68 = (v53 > 3);
                if (v68) {
                    break __L54;
                }
            }
            var v71 = (v58++);
        }
        var v72 = (v53++);
    }
}
console.log(v10, v15);
var v2 = 0;
while ((v2 < 10)) {
    var v20 = (v15 == 2);
    if (v20) {
        continue;
        var v44 = 0;
        v53 = 0;
        console.log(v53, v58);
        v45 = 0;
        while ((v45 < 10)) {
            var v77 = [1, 2, 3, 4];
            var v78 = (v79) => {
                var v81 = (v79 == 2);
                if (v81) {
                    return 0;
                }
                var v74 = 0;
                v74 += v79;
            };
            var v86 = (typeof v77?.each === "function" ? v77.each(v78) : null);
            v44 += v86;
            var v50 = v44;
            v51 = (v45++);
        }
        console.log(v44, v50);
    }
    var v34 = [1, 2, 3, 4];
    v35 = (v36) => {
        var v38 = (v36 == 2);
        if (v38) {
            return 0;
        }
        var v31 = 0;
        v31 += v36;
    };
    var v43 = (typeof v34?.each === "function" ? v34.each(v35) : null);
    v1 += v43;
    var v7 = v1;
    var v8 = (v2++);
}
console.log(v1, v7);
