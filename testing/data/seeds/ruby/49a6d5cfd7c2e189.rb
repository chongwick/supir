    inf = Float::INFINITY
    nan = Float::NAN
    assert_operator(1.0, :eql?, 1.0)
    assert_operator(inf, :eql?, inf)
    assert_not_operator(nan, :eql?, nan)
    assert_not_operator(1.0, :eql?, nil)

    assert_equal(1.0, 1)
    assert_not_equal(1.0, 2**32)
    assert_not_equal(1.0, nan)
    assert_not_equal(1.0, nil)
