    buffer = IO::Buffer.for("abcdef").dup
    slice = buffer.slice(2, 2)

    assert_same slice, slice.resize(4)
    assert_equal "cdef", slice.get_string

    slice.set_string("X")
    assert_equal "abXdef", buffer.get_string

    slice.resize(1)
    assert_equal "X", slice.get_string
