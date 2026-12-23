    str = nil.to_s
    assert_equal("", str)
    assert_predicate(str, :frozen?)
    assert_same(str, nil.to_s)
