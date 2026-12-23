    assert_raise(ArgumentError) {[1, Float::NAN].max}
    assert_raise(ArgumentError) {[1.0, Float::NAN].max}
    assert_raise(ArgumentError) {[Float::NAN, 1].max}
    assert_raise(ArgumentError) {[Float::NAN, 1.0].max}
