    buffer = IO::Buffer.for("A")
    # Width must be at least 1
    assert_raise(ArgumentError) do
      buffer.hexdump(0, 1, 0)
    end
