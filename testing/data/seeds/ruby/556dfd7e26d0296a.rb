    a = (1..100).to_a
    assert_equal(Set[0], Set.new(a){a.clear; 0})
