    set1 = Set[1, 2]
    assert_equal('Set[1, 2]', set1.inspect)

    set2 = Set[Set[0], 1, 2, set1]
    assert_equal('Set[Set[0], 1, 2, Set[1, 2]]', set2.inspect)

    set1.add(set2)
    assert_equal('Set[Set[0], 1, 2, Set[1, 2, Set[...]]]', set2.inspect)

    c = Class.new(Set::CoreSet)
    c.set_temporary_name("_MySet")
    assert_equal('_MySet[1, 2]', c[1, 2].inspect)

    c = Class.new(Set)
    c.set_temporary_name("_MySet")
    assert_equal('#<_MySet: {1, 2}>', c[1, 2].inspect)
