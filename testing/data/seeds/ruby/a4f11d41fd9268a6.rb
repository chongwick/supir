    n = 1 << 120
    assert_equal([1, 2], (1..n).lazy.each_slice(2).first)
    assert_equal([[1, 2], [3, 4]], (1..n).lazy.each_slice(2).first(2))
