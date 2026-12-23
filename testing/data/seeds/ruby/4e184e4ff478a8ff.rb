    pr = proc {|a, b| a + b }.curry.dup
    assert_equal(3, pr.call(1).call(2))
    assert_equal(3, pr.call(1, 2))
