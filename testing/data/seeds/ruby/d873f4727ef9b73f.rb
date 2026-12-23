begin
    buffer = IO::Buffer.for("test")
    source = buffer.source

    assert_same buffer, buffer.advance(1)
    assert_equal 3, buffer.size
    assert_equal "est", buffer.get_string
    assert_same source, buffer.source
    assert_equal "test", source
  ensure
    buffer&.free unless buffer&.null?
end
