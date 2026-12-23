begin
    buffer = IO::Buffer.for("test")

    buffer.advance(buffer.size)

    assert_predicate buffer, :valid?
    assert_predicate buffer, :empty?
    assert_equal "", buffer.get_string
  ensure
    buffer&.free unless buffer&.null?
end
