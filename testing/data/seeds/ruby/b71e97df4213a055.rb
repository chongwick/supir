    set = Set[1, 2, 3]
    mset = Marshal.load(Marshal.dump(set))
    assert_equal(set, mset)
    assert_equal(set.compare_by_identity?, mset.compare_by_identity?)

    set.compare_by_identity
    mset = Marshal.load(Marshal.dump(set))
    assert_equal(set, mset)
    assert_equal(set.compare_by_identity?, mset.compare_by_identity?)

    set.instance_variable_set(:@a, 1)
    mset = Marshal.load(Marshal.dump(set))
    assert_equal(set, mset)
    assert_equal(set.compare_by_identity?, mset.compare_by_identity?)
    assert_equal(1, mset.instance_variable_get(:@a))

    old_stdlib_set_data = "\x04\bo:\bSet\x06:\n@hash}\bi\x06Ti\aTi\bTF".b
    set = Marshal.load(old_stdlib_set_data)
    assert_equal(Set[1, 2, 3], set)

    old_stdlib_set_cbi_data = "\x04\bo:\bSet\x06:\n@hashC:\tHash}\ai\x06Ti\aTF".b
    set = Marshal.load(old_stdlib_set_cbi_data)
    assert_equal(Set[1, 2].compare_by_identity, set)
