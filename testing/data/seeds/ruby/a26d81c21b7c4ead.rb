    assert_equal(1.0, 2.0.send(:/, 2))
    assert_equal(1.0, 2.0.send(:/, (2**32).coerce(2).first))
    assert_equal(1.0, 2.0.send(:/, 2.0))
    assert_equal(0.0, 2.0.send(:/, Float::INFINITY))
    assert_raise(TypeError) { 2.0.send(:/, nil) }
