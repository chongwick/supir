    n = 1 << 120
    assert_equal([1, 2], (1..n).lazy.each_cons(2).first)
    assert_equal([[1, 2], [2, 3]], (1..n).lazy.each_cons(2).first(2))
