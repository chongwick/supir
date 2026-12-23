    assert_raise(ArgumentError) {[1, Float::NAN].min}
    assert_raise(ArgumentError) {[1.0, Float::NAN].min}
    assert_raise(ArgumentError) {[Float::NAN, 1].min}
    assert_raise(ArgumentError) {[Float::NAN, 1.0].min}
