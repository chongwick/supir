    assert_raise ArgumentError do
      IO::Buffer.string(-1)
    end
