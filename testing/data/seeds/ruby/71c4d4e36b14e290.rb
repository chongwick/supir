    assert_equal(1, 5.remainder(4))
    assert_predicate(4.remainder(Float::NAN), :nan?)
