    buffer = IO::Buffer.for("test").freeze

    assert_raise(FrozenError) { buffer.advance(1) }
    assert_equal "test", buffer.get_string
