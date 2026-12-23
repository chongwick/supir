begin
    buffer = IO::Buffer.for("Hello World")
    slice = buffer.slice(0, 5)

    assert_predicate slice, :valid?
    buffer.free
    refute_predicate slice, :valid?
    assert_raise(IO::Buffer::InvalidatedError) {slice.get_string}
  ensure
    buffer&.free
end
