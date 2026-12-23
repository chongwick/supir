    assert_equal(0.0, 2.0.send(:-, 2))
    assert_equal(0.0, 2.0.send(:-, (2**32).coerce(2).first))
    assert_equal(0.0, 2.0.send(:-, 2.0))
    assert_equal(-Float::INFINITY, 2.0.send(:-, Float::INFINITY))
    assert_predicate(2.0.send(:-, Float::NAN), :nan?)
    assert_raise(TypeError) { 2.0.send(:-, nil) }
