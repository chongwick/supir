const prototype = new String("a");
Object.defineProperty(Object.create(prototype), "length", { value: 1, writable: true, enumerable: true, configurable: true });

function test() {
    const object = Object.create(prototype);
    object.length = 5;
    return object;
}
noInline(test);

for (let i = 0; i < testLoopCount; ++i) {
    const object = test();
    if (Object.hasOwn(object, "length") || object.length !== 1)
        throw new Error("length should not have been written");
}
