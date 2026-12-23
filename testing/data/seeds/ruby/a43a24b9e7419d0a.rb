    assert_raise(ArgumentError) { 4r**400000000000000000000 }
    exp = 4**40000000
    assert_equal exp, 4r**40000000
    assert_equal 1r/exp, (1/4r)**40000000
