    set = Set[1,2,3].freeze
    assert_raise(FrozenError) { set.send(:initialize_copy, Set[4,5,6]) }
    assert_equal(Set[1,2,3], set)
