begin
    buffer = IO::Buffer.for("test")
    slice = buffer.slice(0, 2)

    slice.locked do
      assert_predicate buffer, :locked?
      assert_raise(IO::Buffer::LockedError) {buffer.free}
    end
  ensure
    buffer&.free
end
