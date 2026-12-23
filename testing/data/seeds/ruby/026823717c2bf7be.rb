    klass = Data.define(:foo)
    sc = klass.new(foo: 1).singleton_class
    assert_equal([:foo], sc.members)
    assert_raise(TypeError) { sc.new(1) }
    assert_raise(TypeError) { sc.new(foo: 1) }
    assert_raise(TypeError) { sc.new }
