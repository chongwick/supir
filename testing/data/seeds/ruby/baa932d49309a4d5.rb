    a = [1, 2, 3]
    assert_raise(FrozenError) { a.fill { a.freeze; 9 } }
    assert_equal([1, 2, 3], a)

    a = [1, 2, 3]
    assert_raise(FrozenError) { a.fill { |i| a.freeze if i == 1; 9 } }
    assert_equal([9, 2, 3], a)
