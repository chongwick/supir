    s = "foo"
    set = Set.new
    set << s
    stored = set.to_a.first
    assert_not_same(s, stored)
    assert_predicate(stored, :frozen?)

    s2 = "bar"
    iset = Set.new.compare_by_identity
    iset << s2
    stored2 = iset.to_a.first
    assert_same(s2, stored2)
    assert_not_predicate(stored2, :frozen?)

    sf = "baz".freeze
    set2 = Set.new
    set2 << sf
    assert_same(sf, set2.to_a.first)
