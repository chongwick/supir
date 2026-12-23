    e = [].slice_when {|a, b| flunk "should not be called" }
    assert_equal([], e.to_a)
