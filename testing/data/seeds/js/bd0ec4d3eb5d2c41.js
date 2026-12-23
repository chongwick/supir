function shouldBe(actual, expected) {
    if (actual !== expected)
        throw new Error("bad value: expected " + expected + " but got " + actual);
}

(function () {
    "use strict";

    const g = function () { return "SENTINEL"; };

    const DESC = Object.create(null);
    Object.defineProperty(DESC, "enumerable", { value: true, writable: true, enumerable: true, configurable: true });
    Object.defineProperty(DESC, "configurable", { value: true, writable: true, enumerable: true, configurable: true });
    Object.defineProperty(DESC, "writable", { value: true, writable: true, enumerable: true, configurable: true });
    Object.defineProperty(DESC, "value", { get: g, configurable: true });

    $vm.makeGetterSetterSummaryBitStale(DESC);

    function define(object) {
        Object.defineProperty(object, "k", DESC);
        return object;
    }

    for (let i = 0; i < testLoopCount; ++i) {
        const target = define({});
        const pd = Object.getOwnPropertyDescriptor(target, "k");
        shouldBe(typeof pd, "object");
        shouldBe("value" in pd, true);
        shouldBe(pd.value, "SENTINEL");
        shouldBe(pd.writable, true);
        shouldBe(pd.enumerable, true);
        shouldBe(pd.configurable, true);
        shouldBe(Reflect.get(target, "k"), "SENTINEL");
        shouldBe(target.k, "SENTINEL");
    }
})();
