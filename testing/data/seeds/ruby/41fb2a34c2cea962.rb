begin
    buffer = IO::Buffer.for("test")

    assert_predicate buffer, :readonly?
    buffer.advance(2)
    assert_equal "st", buffer.get_string
  ensure
    buffer&.free unless buffer&.null?
end
