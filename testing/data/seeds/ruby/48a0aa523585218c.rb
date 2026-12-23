    buffer = IO::Buffer.for("abcdef").dup
    slice = buffer.slice(2, 2)

    error = assert_raise(ArgumentError) do
      slice.resize(5)
    end

    assert_equal "Resized slice exceeds its source buffer!", error.message
    assert_equal 2, slice.size
    assert_equal "cd", slice.get_string
