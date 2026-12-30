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
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
}
var v3 = null;
var v4 = null;
function* g() {
    v3 += 1;
    var v7 = (yield);
    v4 *= 1;
}
var v83 = (v84) => {
    var v579 = Object;
    var v580 = BigInt;
    var v582 = v579.getOwnPropertyDescriptor(v580, "length");
    var v595 = v582.value;
    if (v595) {
        var v101 = g();
    }
    var v85 = ("" <= "hello\n");
};
v3 = 0;
v4 = 0;
try {
    var v394 = () => {
        return true;
    };
    var v397 = v394;
    var v403 = v397;
    var v405 = __assert(v403, false);
    var v209 = v405;
}
catch (__e206) {
if ((typeof RangeError === "function" && __e206 instanceof RangeError)) {
    var v211 = __e206;
    var v726 = (10000 + 1);
    var v727 = ((typeof Math === "undefined" ? undefined : Math)?.min?.(100000, v726) ?? null);
    var v728 = ({"length": v727});
    var v729 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v728 ?? []) ?? null);
    var v730 = (typeof v729?.keys === "function" ? v729.keys() : null);
    var v731 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v730 ?? []) ?? null);
    var v291 = null;
    var v293 = (v291?.args);
    var v295 = (v293?.[0]);
    var v274 = (typeof v731?.slice === "function" ? v731.slice(v295) : null);
    var v713 = (typeof v274?.values === "function" ? v274.values() : null);
    var v275 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v713 ?? []) ?? null);
    var v213 = v275;
}
else {
    throw __e206;
}
}
var v12 = 0;
var C = class C {
    *method(v14) {
        var v15 = null;
        var v710 = (typeof Array === "function" ? Array : __missing)(4000000);
        var v711 = (typeof v710?.keys === "function" ? v710.keys() : null);
        var v712 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v711 ?? []) ?? null);
        var v44 = (v45) => {
            var v46 = (String("") + String("hello\n"));
            var v499 = "12345678";
            var v546 = 400;
            for (var v548 of __values(v546)) {
                var v551 = (-1);
                var v554 = v551;
                var v555 = ((v499 ??= [])[v554] = "ab");
            }
        };
        var v47 = (typeof v712?.forEach === "function" ? v712.forEach(v44) : null);
        if (v47) {
            try {
                var v716 = ((typeof Math === "undefined" ? undefined : Math)?.min?.(100000, 10) ?? null);
                var v717 = ({"length": v716});
                var v718 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v717 ?? []) ?? null);
                var v719 = (typeof v718?.keys === "function" ? v718.keys() : null);
                var v601 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v719 ?? []) ?? null);
                var v602 = (v603) => {
                    var v610 = (v611) => {
                        var v612 = v611;
                        return v612;
                    };
                    var v597 = /\D/m;
                    var v599 = (typeof "31415926535897932384626433832795028841971693993751058209749445923078164062862089\n98628034825342117067982148086513282306647093844609550582231725359408128481117450\n28410270193852110555964462294895493038196442881097566593344612847564823378678316\n52712019091456485669234603486104543266482133936072602491412737245870066063155881\n74881520920962829254091715364367892590360011330530548820466521384146951941511609\n43305727036575959195309218611738193261179310511854807446237996274956735188575272\n48912279381830119491298336733624406566430860213949463952247371907021798609437027\n70539217176293176752384674818467669405132000568127145263560827785771342757789609\n17363717872146844090122495343014654958537105079227968925892354201995611212902196\n08640344181598136297747713099605187072113499999983729780499510597317328160963185\n95024459455346908302642522308253344685035261931188171010003137838752886587533208\n38142061717766914730359825349042875546873115956286388235378759375195778185778053\n21712268066130019278766111959092164201989380952572010654505906988788448549\n"?.replace === "function" ? "31415926535897932384626433832795028841971693993751058209749445923078164062862089\n98628034825342117067982148086513282306647093844609550582231725359408128481117450\n28410270193852110555964462294895493038196442881097566593344612847564823378678316\n52712019091456485669234603486104543266482133936072602491412737245870066063155881\n74881520920962829254091715364367892590360011330530548820466521384146951941511609\n43305727036575959195309218611738193261179310511854807446237996274956735188575272\n48912279381830119491298336733624406566430860213949463952247371907021798609437027\n70539217176293176752384674818467669405132000568127145263560827785771342757789609\n17363717872146844090122495343014654958537105079227968925892354201995611212902196\n08640344181598136297747713099605187072113499999983729780499510597317328160963185\n95024459455346908302642522308253344685035261931188171010003137838752886587533208\n38142061717766914730359825349042875546873115956286388235378759375195778185778053\n21712268066130019278766111959092164201989380952572010654505906988788448549\n".replace(v597, "") : null);
                    var v606 = (typeof v599?.slice === "function" ? v599.slice(v603) : null);
                    var v607 = (typeof v606?.split === "function" ? v606.split("") : null);
                    var v609 = [v607];
                    var v614 = (typeof v609?.map === "function" ? v609.map(v610) : null);
                    return v614;
                };
                var v616 = (typeof v601?.flatMap === "function" ? v601.flatMap(v602) : null);
                var v639 = (typeof v616?.slice === "function" ? v616.slice(0, 100) : null);
                var v679 = (typeof v639?.slice === "function" ? v639.slice((-1)) : null);
                var v389 = v679;
            }
            catch (__e386) {
            if ((typeof RangeError === "function" && __e386 instanceof RangeError)) {
                var v391 = __e386;
                var v393 = "ValueError";
            }
            else {
                throw __e386;
            }
            }
            v15 = g();
            try {
                var v264 = "{:10.1b}";
            }
            catch (__e261) {
            if ((typeof RangeError === "function" && __e261 instanceof RangeError)) {
                var v266 = __e261;
                var v268 = "ValueError";
            }
            else {
                throw __e261;
            }
            }
        }
        var v21 = "A".repeat(65536);
        var v22 = ([v21] = v15);
        var v24 = __assert(v3, 1);
        var v26 = __assert(v4, "1");
        v12 = (v12 + "1");
    }
};
var v29 = (new C());
var v30 = [];
var v31 = v29.method(v30);
var v32 = v31.next();
var v34 = __assert(v12, 1);
