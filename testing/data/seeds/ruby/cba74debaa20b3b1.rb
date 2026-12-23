    huge = 2**1024
    assert_equal(Float::INFINITY, huge.fdiv(0))
    assert_equal(-Float::INFINITY, (-huge).fdiv(0))
    assert_equal(Float::INFINITY, huge.fdiv(0.0))
    assert_equal(-Float::INFINITY, huge.fdiv(-0.0))
    assert_equal(-Float::INFINITY, (-huge).fdiv(0.0))

    # 1 / signed zero checks the sign of the zero
    assert_equal(Float::INFINITY, 1 / huge.fdiv(Float::INFINITY))
    assert_equal(-Float::INFINITY, 1 / (-huge).fdiv(Float::INFINITY))
    assert_equal(-Float::INFINITY, 1 / huge.fdiv(-Float::INFINITY))
    assert_equal(-Float::INFINITY, 1 / (2**64).fdiv(-Float::INFINITY))
