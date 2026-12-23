    assert_raise(ArgumentError) { -1.bit_count }
    assert_raise(ArgumentError) { -19.bit_count }
    assert_raise(ArgumentError) { (-2**1000).bit_count }
