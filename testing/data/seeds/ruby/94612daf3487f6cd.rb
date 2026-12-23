    assert_predicate((0.0).modulo(Float::NAN), :nan?)
    assert_predicate((1.0).modulo(Float::NAN), :nan?)
    assert_predicate(Float::INFINITY.modulo(1), :nan?)
