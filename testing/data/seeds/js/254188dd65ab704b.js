function newTarget(prototype, log) {
    return new Proxy(function() { }, {
        get(target, key, receiver) {
            log.push("get " + String(key));
            if (key === "prototype") {
                if (prototype === null)
                    throw 0;
                return prototype;
            }
            return Reflect.get(target, key, receiver);
        },
    });
}

{
    let log = [];
    let value = {
        [Symbol.toPrimitive](hint) {
            log.push("toPrimitive " + hint);
            return "ab";
        },
    };
    let proto = {};
    let result = Reflect.construct(String, [value], newTarget(proto, log));
    if (log.join(",") !== "toPrimitive string,get prototype")
        throw new Error("order " + log.join(","));
    if (Object.getPrototypeOf(result) !== proto)
        throw new Error("prototype");
    if (String.prototype.valueOf.call(result) !== "ab")
        throw new Error("value " + result);
}

{
    let log = [];
    let value = {
        [Symbol.toPrimitive]() {
            throw new Error("prim");
        },
    };
    try {
        Reflect.construct(String, [value], newTarget({}, log));
        throw new Error("missing throw");
    } catch (e) {
        if (String(e) !== "Error: prim")
            throw e;
    }
    if (log.length)
        throw new Error("prototype read " + log.join(","));
}

{
    let log = [];
    let value = {
        [Symbol.toPrimitive](hint) {
            log.push("toPrimitive " + hint);
            return "ab";
        },
    };
    try {
        Reflect.construct(String, [value], newTarget(null, log));
        throw new Error("missing prototype throw");
    } catch (e) {
        if (e !== 0)
            throw e;
    }
    if (log.join(",") !== "toPrimitive string,get prototype")
        throw new Error("throw order " + log.join(","));
}

{
    let log = [];
    try {
        Reflect.construct(String, [Symbol.iterator], newTarget({}, log));
        throw new Error("missing symbol throw");
    } catch (e) {
        if (!(e instanceof TypeError))
            throw e;
    }
    if (log.length)
        throw new Error("symbol read " + log.join(","));
}

{
    let log = [];
    let proto = {};
    let result = Reflect.construct(String, [], newTarget(proto, log));
    if (log.join(",") !== "get prototype")
        throw new Error("empty " + log.join(","));
    if (Object.getPrototypeOf(result) !== proto)
        throw new Error("empty prototype");
    if (String.prototype.valueOf.call(result) !== "")
        throw new Error("empty value");
}

{
    let log = [];
    let value = {
        [Symbol.toPrimitive](hint) {
            log.push(hint);
            return "z";
        },
    };
    if (String(value) !== "z")
        throw new Error("call");
    if (log.join(",") !== "string")
        throw new Error("call order " + log.join(","));
}
