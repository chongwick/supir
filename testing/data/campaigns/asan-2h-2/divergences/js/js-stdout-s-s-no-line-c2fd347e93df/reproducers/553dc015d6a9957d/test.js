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
var v500 = (10 + 1);
var v501 = ((typeof Math === "undefined" ? undefined : Math)?.min?.(100000, v500) ?? null);
var v502 = ({"length": v501});
var v503 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v502 ?? []) ?? null);
var v504 = (typeof v503?.keys === "function" ? v503.keys() : null);
var v505 = ((typeof Array === "undefined" ? undefined : Array)?.from?.(v504 ?? []) ?? null);
var v42 = (typeof v505?.slice === "function" ? v505.slice(0) : null);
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
var A_481 = class A_481 {
    foo() {
    }
    bar() {
        var v485 = this;
        var v486 = (typeof v485?.foo === "function" ? v485.foo() : null);
        var v488 = (typeof v486?.repeat === "function" ? v486.repeat(5) : null);
        var v489 = ((typeof console === "undefined" ? undefined : console)?.log?.(v488) ?? null);
    }
};
var B_482 = class B_482 extends __parent(A_481) {
    prop = "x";
    foo() {
        var v492 = this;
        var v493 = (v492?.prop);
        return v493;
    }
};
var v75 = ({0: 0, "a": 1});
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
var v119 = (delete v101?.[2]);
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
}
var v185 = foo_181();
v101 = [v185, 2, 3];
var v154 = __push((v101 ??= []), 4);
var v156 = test_is_list_1("append implicit", v101);
v101 = [1, 2, 3];
var v163 = ((v101 ??= [])[3] = 4);
var v165 = test_is_list_1("append explicit", v101);
v101 = [1, 2, 3];
var v172 = ((v101 ??= [])[4] = 5);
var v174 = test_is_list_1("append with gap", v101);
