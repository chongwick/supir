    str = false.to_s
    assert_equal("false", str)
    assert_predicate(str, :frozen?)
    assert_same(str, false.to_s)
