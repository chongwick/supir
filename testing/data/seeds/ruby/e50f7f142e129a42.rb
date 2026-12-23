    assert_raise(TypeError) { (1..).reverse_each {} }

    enum = nil
    assert_nothing_raised { enum = (1..).reverse_each }
    assert_raise(TypeError) { enum.each {} }
