begin
    buffer = IO::Buffer.new(8)
    slice = buffer.slice(2, 4)
    buffer.resize(1)

    assert_raise(IO::Buffer::InvalidatedError) { slice.advance(1) }
    assert_equal 4, slice.size
  ensure
    buffer&.free unless buffer&.null?
end
