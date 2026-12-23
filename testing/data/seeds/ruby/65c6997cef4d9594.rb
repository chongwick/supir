    assert_equal(false, Object.new.send(:!))
    assert_equal(true, nil.send(:!))
