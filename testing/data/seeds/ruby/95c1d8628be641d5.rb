begin
    buffer = IO::Buffer.for("Hello World").dup
    slice = buffer.slice

    assert_raise(IO::Buffer::LockedError) do
      slice.each(:U8) do
        buffer.resize(32)
      end
    end

    assert_equal "Hello World", slice.get_string
    refute_predicate buffer, :locked?
    refute_predicate slice, :locked?
  ensure
    buffer&.free
end
