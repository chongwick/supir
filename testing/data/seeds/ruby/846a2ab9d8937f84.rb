    set = Set[1,2,3]
    assert_raise(FrozenError) { set.delete_if { set.freeze } }
    assert_equal(Set[1,2,3], set)

    set = Set[1,2,3]
    assert_raise(FrozenError) { set.reject! { set.freeze } }
    assert_equal(Set[1,2,3], set)
