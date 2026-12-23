    set = Set[3, 1, 2]
    assert_equal([3, 1, 2], set.to_a)

    iset = Set.new.compare_by_identity
    iset.merge([3, 1, 2])
    assert_equal([3, 1, 2], iset.to_a)
