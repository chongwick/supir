    assert_equal(true, 1.frozen?)
    1.freeze
    assert_equal(true, 1.frozen?)
    assert_equal(true, 2.frozen?)
    assert_equal(true, true.frozen?)
    assert_equal(true, false.frozen?)
    assert_equal(true, nil.frozen?)
