    buffer = IO::Buffer.new(4)
    buffer.set_string("test")
    buffer.freeze

    assert_raise(FrozenError) do
      buffer.transfer
    end

    refute_predicate buffer, :null?
    assert_equal "test", buffer.get_string
