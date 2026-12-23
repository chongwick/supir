    buffer = IO::Buffer.for("abcdef").dup
    parent = buffer.slice(1, 2)
    slice = parent.slice(1, 1)

    assert_raise(ArgumentError) { slice.resize(4) }

    parent.resize(5)
    slice.resize(4)
    assert_equal "cdef", slice.get_string
