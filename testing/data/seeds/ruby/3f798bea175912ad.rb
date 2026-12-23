    set = Set[1,2,3]
    assert_raise(FrozenError) { set.keep_if { set.freeze; false } }
    assert_equal(Set[1,2,3], set)

    set = Set[1,2,3]
    assert_raise(FrozenError) { set.select! { set.freeze; false } }
    assert_equal(Set[1,2,3], set)
