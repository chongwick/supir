begin
    inner = IO::Buffer.new(IO::Buffer::PAGE_SIZE)
    slice = inner.slice(2, 8)
    inner.free

    assert_raise(IO::Buffer::InvalidatedError) do
      slice.resize(0)
    end
    refute_predicate slice, :valid?

    inner.resize(IO::Buffer::PAGE_SIZE)
    inner.set_string("abcdefghij")
    assert_predicate slice, :valid?
    assert_equal "cdefghij", slice.get_string
  ensure
    inner&.free unless inner&.null?
end
