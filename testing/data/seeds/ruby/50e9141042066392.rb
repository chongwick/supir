begin
    buffer = IO::Buffer.new(4)

    assert_raise(IO::Buffer::AccessError) { buffer.advance(1) }
    assert_equal 4, buffer.size
  ensure
    buffer&.free unless buffer&.null?
end
