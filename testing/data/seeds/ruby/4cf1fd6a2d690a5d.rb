    set1 = Set[1, 2]
    assert_equal('Set[1, 2]', set1.to_s)

    set2 = Set[Set[0], 1, 2, set1]
    assert_equal('Set[Set[0], 1, 2, Set[1, 2]]', set2.to_s)

    set1.add(set2)
    assert_equal('Set[Set[0], 1, 2, Set[1, 2, Set[...]]]', set2.to_s)
