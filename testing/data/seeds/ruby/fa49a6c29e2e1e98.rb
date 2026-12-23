    a1, a2 = "a", "a"
    set_default1 = Set[a1]
    set_default2 = Set[a2]
    assert_equal(set_default1, set_default2)
    assert_equal(set_default1.hash, set_default2.hash)

    iset = Set.new.compare_by_identity
    iset.merge([a1, a2])
    assert_not_equal(set_default1, iset)
    refute_equal(set_default1.hash, iset.hash)
