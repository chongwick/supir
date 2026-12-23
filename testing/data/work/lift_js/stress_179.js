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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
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
var Base_1 = class Base_1 {
    static hello() {
        return "hi";
    }
};
var Counter_7 = class Counter_7 extends __parent(Base_1) {
    n = 0;
    static STEP = 8;
    static log = null;
    constructor(v10 = 1) {
        super(...arguments);
        var v11 = this;
        var v12 = (v11.n = v10);
        var v20 = null;
        var v26 = (v20?.["n"]);
        console.log(v26);
        var v27 = null;
        var v35 = [v27, 1, 2];
        var v40 = ({"a": 1, "b": 2});
        var v43 = ((v35 ??= [])[0] = 9);
        var v45 = __push((v35 ??= []), 0);
        var v48 = ((v40 ??= [])["a"] += 5);
        var v52 = (((v40 ??= [])["c"] ??= {})["d"] = 7);
        var v55 = [...__values(v35), 0];
        var v57 = (delete v40?.["b"]);
        var v59 = (v55?.[1]);
        console.log(v59);
        var v61 = (v35 = undefined);
    }
    bump() {
        var v14 = this;
        var v16 = (v14.n += 2);
        var v17 = (v14?.n);
        return v17;
    }
};
var v20 = (new Counter_7(3));
var v21 = (typeof v20?.bump === "function" ? v20.bump() : null);
console.log(v21);
var v23 = (Counter_7?.STEP);
console.log(v23);
var v26 = (v20?.["n"]);
console.log(v26);
var v27 = null;
var v28 = (typeof Base_1?.hello === "function" ? Base_1.hello() : null);
console.log(v28);
var v30 = __instanceof(v20, Base_1);
console.log(v30);
var Base_62 = class Base_62 {
    static hello() {
        return "hi";
    }
};
var Counter_68 = class Counter_68 extends __parent(Base_62) {
    n = 0;
    static STEP = 8;
    static log = null;
    constructor(v71 = 1) {
        super(...arguments);
        var v72 = this;
        var v73 = (v72.n = v71);
    }
    bump() {
        var v75 = this;
        var v77 = (v75.n += 2);
        var v78 = (v75?.n);
        return v78;
    }
};
var v81 = (new Counter_68(3));
var v82 = (typeof v81?.bump === "function" ? v81.bump() : null);
console.log(v82);
var v84 = (Counter_68?.STEP);
console.log(v84);
var v87 = (v81?.["n"]);
console.log(v87);
var v89 = (typeof Base_62?.hello === "function" ? Base_62.hello() : null);
console.log(v89);
var v91 = __instanceof(v81, Base_62);
console.log(v91);
