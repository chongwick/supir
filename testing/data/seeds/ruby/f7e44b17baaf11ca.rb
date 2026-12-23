    assert_raise(TypeError) { Class.allocate }

    allocator = Class.instance_method(:allocate)
    assert_raise(TypeError) { allocator.bind_call(Class) }
    assert_nothing_raised { allocator.bind(Rational).call }
    assert_nothing_raised { allocator.bind_call(Rational) }
