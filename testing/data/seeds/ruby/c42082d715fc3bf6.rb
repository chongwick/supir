    x = 3
    assert_nothing_raised { eval("x **= 2") }
    assert_equal(9, x)
