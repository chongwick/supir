    set = Set[1,2,3]
    assert_raise(TypeError) { set.send(:initialize_copy, [4,5,6]) }
    assert_equal(Set[1,2,3], set)
