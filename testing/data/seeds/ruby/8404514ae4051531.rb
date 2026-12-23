begin
    buffer = IO::Buffer.for("Hello World").dup

    assert_raise(IO::Buffer::LockedError) do
      buffer.each(:U8) do
        buffer.free
      end
    end

    assert_equal "Hello World", buffer.get_string
    refute_predicate buffer, :locked?
  ensure
    buffer&.free
end
