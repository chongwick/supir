    assert_equal([0], [0].last(2))
    assert_raise(ArgumentError) { [0].last(-1) }
