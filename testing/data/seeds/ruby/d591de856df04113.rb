    buffer = IO::Buffer.for("abcdef").dup
    slice = buffer.slice(2, 2)

    slice.locked do
      slice.resize(4)
      assert_equal "cdef", slice.get_string

      assert_raise(IO::Buffer::LockedError) do
        buffer.resize(8)
      end
    end
