    c = GC.count
    GC.start
    assert_operator(c, :<, GC.count)
