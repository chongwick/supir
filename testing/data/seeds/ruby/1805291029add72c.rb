    a = Numeric.new
    assert_equal(0, a <=> a)
    assert_nil(a <=> :foo)
