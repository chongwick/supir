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
function __array(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (Array.isArray(value)) {
        return value;
    }
    if (typeof value !== "object") {
        return [value];
    }
    if (typeof value[Symbol.iterator] !== "function") {
        return Object.values(value);
    }
    var items = [];
    for (var item of value) {
        if (items.push(item) >= 65536) {
            break;
        }
    }
    return items;
}
function __take(values, kind) {
    var last = values[values.length - 1];
    return typeof last === kind && last !== null ? values.pop() : undefined;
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
function __super_method(value, name) {
    try {
        var method = Object.getPrototypeOf(Object.getPrototypeOf(value))[name];
        if (typeof method === "function" && name !== "__constructor") {
            return method.bind(value);
        }
    } catch (error) {
        return function () {};
    }
    return function () {};
}
var v51 = null;
var Base = class Base {
    constructor(v6 = 1, ...v7) {
        var {k: v8} = __take(v7, "object") ?? {};
        var v9 = __super_method(this, "__constructor")(v6);
        var p = v6;
super.x = p; var q = new.target;
    }
};
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    static *class(v14 = 1, ...v15) {
        var {k: v16} = __take(v15, "object") ?? {};
        var v17 = super.a(v14);
        var p = v14;
super.x = p; var q = new.target;
    }
    ["constructor"](v30 = 1, ...v31) {
        var {k: v32} = __take(v31, "object") ?? {};
        var v33 = super.constructor(v30);
        var p = v30;
super.x = p; var q = new.target;
        var v47 = 12;
        var v48 = 5;
        var v49 = (v47 + v48);
        console.log(v49);
        console.log(v51);
        var v53 = (v47 * v48);
        console.log(v53);
        var v55 = (v47 / v48);
        console.log(v55);
        var v57 = (v47 % v48);
        console.log(v57);
        var v59 = (v47 ** v48);
        console.log(v59);
        var v61 = (String(v47) + String(v48));
        console.log(v61);
        var v65 = null;
        var v63 = (v47 == v48);
        console.log(v63);
        console.log(v65);
        var v67 = (v47 === v48);
        console.log(v67);
        var v69 = (v47 !== v48);
        console.log(v69);
        var v71 = (v47 < v48);
        console.log(v71);
        var v73 = (v47 <= v48);
        console.log(v73);
        var v75 = (v47 > v48);
        console.log(v75);
        var v77 = (v47 >= v48);
        console.log(v77);
        var v79 = __cmp(v47, v48);
        console.log(v79);
        var v85 = (!v47 !== !v48);
        var v81 = (v47 && v85);
        console.log(v81);
        var v83 = (v47 || v48);
        console.log(v83);
        console.log(v85);
        var v87 = (v47 & v48);
        console.log(v87);
        var v89 = (v47 | v48);
        console.log(v89);
        var v91 = (v47 ^ v48);
        console.log(v91);
        var v93 = (v47 << v48);
        console.log(v93);
        var v95 = (v47 >> v48);
        console.log(v95);
        var v97 = (v47 >>> v48);
        console.log(v97);
        var v99 = (v47 ?? v48);
        console.log(v99);
        var v101 = (!v47);
        console.log(v101);
        var v103 = (~v47);
        console.log(v103);
        var v105 = (-v47);
        console.log(v105);
        var v107 = (+v47);
        console.log(v107);
        var v109 = (++v47);
        console.log(v109);
        var v111 = (--v47);
        console.log(v111);
        var v113 = (v47++);
        console.log(v113);
        var v115 = (v47--);
        console.log(v115);
        var v119 = (v47 ? "yes" : "no");
        console.log(v119);
        var v121 = Math.trunc(Number(v47));
        console.log(v121);
        var v123 = Number(v47);
        console.log(v123);
        var v125 = String(v47);
        console.log(v125);
        var v127 = Boolean(v47);
        console.log(v127);
        var v129 = __array(v47);
        console.log(v129);
        var v131 = Object(v47);
        console.log(v131);
    }
};
var work = async function* work(v37) {
    var v38 = (await v37);
    var v39 = (yield v38);
    var p = v37;
yield p; await p; return p;
    switch (v39) {
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v46 = (new Sink());
