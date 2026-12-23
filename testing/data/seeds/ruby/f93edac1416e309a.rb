    buffer = IO::Buffer.for("A")
    # Width exceeding maximum (1024) should raise ArgumentError
    assert_raise(ArgumentError) do
      buffer.hexdump(0, 1, 1025)
    end
