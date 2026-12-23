    buffer = IO::Buffer.new(4)
    buffer.set_string("test")
    buffer.freeze

    assert_raise(FrozenError) do
      buffer.resize(8)
    end

    assert_equal 4, buffer.size
    assert_equal "test", buffer.get_string
