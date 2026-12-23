    inf = Float::INFINITY
    assert_not_predicate(inf, :finite?)
    assert_not_predicate(-inf, :finite?)
    assert_predicate(1.0, :finite?)
