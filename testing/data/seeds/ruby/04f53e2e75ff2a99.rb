    assert_equal("foo", :foo.name)
    assert_same(:foo.name, :foo.name)
    assert_predicate(:foo.name, :frozen?)
