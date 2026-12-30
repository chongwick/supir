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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
function test_is_list_1(v2, v3) {
    var v198 = v3;
    var v199 = ((typeof JSON === "undefined" ? undefined : JSON)?.stringify?.(v198) ?? null);
    __write("%s: %s\n", v2, v199);
    var v480 = test_is_list_1("unset end", v3);
}
var v15 = [];
var v16 = test_is_list_1("empty", v15);
var v19 = [1];
var v20 = test_is_list_1("one", v19);
var v24 = [1, 2];
var v25 = test_is_list_1("two", v24);
var v30 = [1, 2, 3];
var v31 = test_is_list_1("three", v30);
var v37 = [1, 2, 3, 4];
var v38 = test_is_list_1("four", v37);
var v728 = (10 + 1);
var v729 = ((typeof Math === "undefined" ? undefined : Math)?.min?.(100000, v728) ?? null);
var v730 = ({"length": v729});
var v731 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v730 ?? []) ?? null);
var v732 = (typeof v731?.keys === "function" ? v731.keys() : null);
var v733 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v732 ?? []) ?? null);
var v42 = (typeof v733?.slice === "function" ? v733.slice(0) : null);
var v43 = test_is_list_1("ten", v42);
var v46 = test_is_list_1("null", null);
var v49 = test_is_list_1("int", 123);
var v52 = test_is_list_1("float", 1.23);
var v55 = test_is_list_1("string", "string");
var v57 = ({});
var v58 = test_is_list_1("object", v57);
var v61 = test_is_list_1("true", true);
var v64 = test_is_list_1("false", false);
var v68 = ({"a": 1});
var v69 = test_is_list_1("string key", v68);
var v484 = [10, 1, (-2)];
var v508 = (v484 + 1);
var v75 = ({0: v508, "a": 1});
var v76 = test_is_list_1("mixed keys", v75);
var v82 = ({0: 0, 1: 1});
var v83 = test_is_list_1("ordered keys", v82);
var v89 = ({1: 0, 0: 1});
var v90 = test_is_list_1("shuffled keys", v89);
var v96 = ({0: 0, 2: 2});
var v97 = test_is_list_1("skipped keys", v96);
var v101 = [1, 2, 3];
var v103 = (delete v101?.[0]);
var v105 = test_is_list_1("unset first", v101);
v101 = [1, 2, 3];
var v111 = (delete v101?.[1]);
var v113 = test_is_list_1("unset middle", v101);
v101 = [1, 2, 3];
var v531 = 3;
v531 *= "789";
var v542 = v531;
var v119 = (delete v101?.[v542]);
var v121 = test_is_list_1("unset end", v101);
v101 = ({0: 1, "a": "a", 1: 2});
var v130 = (delete v101?.["a"]);
var v132 = test_is_list_1("unset string key", v101);
v101 = ({1: 1, 0: 0});
var v139 = (delete v101?.[1]);
var v141 = test_is_list_1("unset into order", v101);
v101 = ({"a": 1});
var v146 = (delete v101?.["a"]);
var v148 = test_is_list_1("unset to empty", v101);
async function foo_181() {
    var v183 = "foo";
    function test_is_list_543(v544, v545) {
        var v709 = v545;
        var v710 = ((typeof JSON === "undefined" ? undefined : JSON)?.stringify?.(v709) ?? null);
        __write("%s: %s\n", v544, v710);
        var v713 = test_is_list_543("unset end", v545);
    }
}
var v185 = foo_181();
v101 = [v185, 2, 3];
var v154 = __push((v101 ??= []), 4);
var v156 = test_is_list_1("append implicit", v101);
v101 = [1, 2, 3];
var v163 = ((v101 ??= [])[3] = 4);
var v165 = test_is_list_1("append explicit", v101);
v101 = [null, 2, 3];
var v172 = ((v101 ??= [])[4] = 5);
var v174 = test_is_list_1("append with gap", v101);
