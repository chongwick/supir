    assert_equal(4, (1..10).each_slice(3).size)
    assert_equal(Float::INFINITY, 1.step.each_slice(3).size)
