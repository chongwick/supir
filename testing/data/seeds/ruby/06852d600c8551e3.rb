    str = true.to_s
    assert_equal("true", str)
    assert_predicate(str, :frozen?)
    assert_same(str, true.to_s)
