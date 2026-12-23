    set = Set[1, 2]
    assert_raise(RuntimeError) { set.each { set.add(3) } }
    assert_raise(RuntimeError) { set.each { set.merge([3]) } }
    assert_raise(RuntimeError) { set.each { set.compare_by_identity } }
    assert_raise(RuntimeError) { set.each { set.reset } }
