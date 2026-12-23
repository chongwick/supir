    assert_raise(ArgumentError) {[1, Float::NAN].sort}
    assert_raise(ArgumentError) {[1.0, Float::NAN].sort}
    assert_raise(ArgumentError) {[Float::NAN, 1].sort}
    assert_raise(ArgumentError) {[Float::NAN, 1.0].sort}
