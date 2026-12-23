    z = 0.0.next_float.prev_float
    assert_equal(0.0, z)
    assert_equal(Float::INFINITY, 1.0/z)
    z = 0.0.prev_float.next_float
    assert_equal(0.0, z)
    assert_equal(-Float::INFINITY, 1.0/z)
