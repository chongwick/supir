begin
    buffer = IO::Buffer.new(128)
    slice = buffer.slice(0, 64)

    buffer.free

    yielded = false
    assert_raise(IO::Buffer::InvalidatedError) do
      slice.locked do
        yielded = true
      end
    end

    refute yielded
    refute_predicate buffer, :locked?
    refute_predicate slice, :locked?
  ensure
    buffer&.free
end
