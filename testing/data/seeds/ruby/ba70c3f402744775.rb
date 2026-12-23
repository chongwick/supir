    buffer = IO::Buffer.for("A")
    assert_raise(ArgumentError) do
      buffer.hexdump(0, 1, -1)
    end
