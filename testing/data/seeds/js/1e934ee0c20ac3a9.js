class TestClass {
    #privateField = 0;
    publicField = 0;

    constructor() {
        this.#privateField = 10;
        this.publicField = 20;
    }

    // Should generate: SetPrivateField
    setPrivate(val) {
        this.#privateField = val;
    }

    // Should generate: SetPrivateField
    incPrivate(){
        this.#privateField++;
    }

    add2Private(x){
        this.#privateField+=x;
    }

    // Should generate: GetPrivateField
    getPrivate() {
        return this.#privateField;
    }

    // Should generate: SetNamedProperty
    setPublic(val) {
        this.publicField = val;
    }

    // Should generate: LoadNamedProperty
    getPublic() {
        return this.publicField;
    }

    force_context_depth() {
        // 1. Force a physical Context object on the heap that cannot be optimized away.
        // We fill it with dummy variables so the context array has occupied slots.
        let pad1 = "garbage_1";
        let pad2 = "garbage_2";
        let pad3 = "garbage_3";
        let pad4 = "garbage_4";

        eval(""); // Defeats Context Allocation Elimination!
        this.#privateField += 5;

        return this.#privateField;
    }
}

function test_private_fields() {
    const instance = new TestClass();
    let val = instance.force_context_depth();

    instance.setPrivate(42);
    instance.getPrivate();
    instance.setPublic(100);
    instance.getPublic();

    instance.incPrivate();
    instance.add2Private(2);
    return [instance.getPrivate(),instance.getPublic(), val]
}

function assert_test_private_fields(arr){
    assertEquals(arr[0], 45);
    assertEquals(arr[1], 100);
    assertEquals(arr[2], 15);
}

// prettier-ignore
function run(){
test_private_fields();

const instance = new TestClass();

__native_PrepareFunctionForOptimization(TestClass.prototype.setPrivate);
__native_PrepareFunctionForOptimization(TestClass.prototype.getPrivate);
__native_PrepareFunctionForOptimization(TestClass.prototype.incPrivate);
__native_PrepareFunctionForOptimization(TestClass.prototype.add2Private);
__native_PrepareFunctionForOptimization(TestClass.prototype.force_context_depth);
__native_PrepareFunctionForOptimization(test_private_fields);

assert_test_private_fields(test_private_fields());

__native_CompileBaseline(TestClass.prototype.setPrivate);
__native_CompileBaseline(TestClass.prototype.getPrivate);
__native_CompileBaseline(TestClass.prototype.incPrivate);
__native_CompileBaseline(TestClass.prototype.add2Private);
__native_CompileBaseline(TestClass.prototype.force_context_depth);
__native_CompileBaseline(test_private_fields);

assert_test_private_fields(test_private_fields());

__native_OptimizeMaglevOnNextCall(TestClass.prototype.setPrivate);
__native_OptimizeMaglevOnNextCall(TestClass.prototype.getPrivate);
__native_OptimizeMaglevOnNextCall(TestClass.prototype.incPrivate);
__native_OptimizeMaglevOnNextCall(TestClass.prototype.add2Private);
__native_OptimizeMaglevOnNextCall(TestClass.prototype.force_context_depth);
__native_OptimizeMaglevOnNextCall(test_private_fields);

assert_test_private_fields(test_private_fields());

// assertMaglevved(TestClass.prototype.setPrivate);
// assertMaglevved(TestClass.prototype.getPrivate);
// assertMaglevved(TestClass.prototype.incPrivate);
// assertMaglevved(TestClass.prototype.add2Private);
// assertMaglevved(TestClass.prototype.force_context_depth);
// assertMaglevved(test_private_fields);

assert_test_private_fields(test_private_fields());

__native_OptimizeFunctionOnNextCall(TestClass.prototype.setPrivate);
__native_OptimizeFunctionOnNextCall(TestClass.prototype.getPrivate);
__native_OptimizeFunctionOnNextCall(TestClass.prototype.incPrivate);
__native_OptimizeFunctionOnNextCall(TestClass.prototype.add2Private);
__native_OptimizeFunctionOnNextCall(TestClass.prototype.force_context_depth);
__native_OptimizeFunctionOnNextCall(test_private_fields);

assert_test_private_fields(test_private_fields());

// assertOptimized(TestClass.prototype.setPrivate);
// assertOptimized(TestClass.prototype.getPrivate);
// assertOptimized(TestClass.prototype.incPrivate);
// assertOptimized(TestClass.prototype.add2Private);
// assertOptimized(TestClass.prototype.force_context_depth);
// assertOptimized(test_private_fields);

assert_test_private_fields(test_private_fields());

}

run();
