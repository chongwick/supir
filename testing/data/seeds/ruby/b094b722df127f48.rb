    string = "Hello World".freeze
    buffer = IO::Buffer.for(string)
    buffer.freeze

    assert_raise(FrozenError) do
      buffer.transfer
    end

    refute_predicate buffer, :null?
    assert_equal string, buffer.get_string
