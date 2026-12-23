    assert_equal([1], Array.try_convert([1]))
    assert_equal(nil, Array.try_convert("1"))
