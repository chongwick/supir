    assert_equal(Set[1,2,3,4,5], (1..5).to_set)
    assert_equal(Set[1,2,3,4], (1...5).to_set)
    assert_raise(RangeError) { (1..).to_set }
