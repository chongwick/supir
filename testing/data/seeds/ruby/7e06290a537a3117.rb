begin
    buffer = IO::Buffer.for("test")

    assert_raise(ArgumentError, "Amount can't be negative!") { buffer.advance(-1) }
    assert_raise(ArgumentError, "Advance amount exceeds buffer size!") { buffer.advance(5) }
    assert_equal "test", buffer.get_string
  ensure
    buffer&.free unless buffer&.null?
end
