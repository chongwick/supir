    string = "Hello World".freeze
    buffer = IO::Buffer.for(string)
    buffer.freeze

    assert_raise(FrozenError) do
      buffer.resize(8)
    end

    assert_equal string.bytesize, buffer.size
    assert_equal string, buffer.get_string
