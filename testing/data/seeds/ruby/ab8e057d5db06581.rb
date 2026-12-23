    assert_equal([0], [0].first(2))
    assert_raise(ArgumentError) { [0].first(-1) }
