    inner = IO::Buffer.new(IO::Buffer::PAGE_SIZE)
    slice = inner.slice(0, 8)
    inner.free

    mask = IO::Buffer.for("ABCDEFGH")
    assert_raise(IO::Buffer::InvalidatedError) { slice & mask }
    assert_raise(IO::Buffer::InvalidatedError) { slice | mask }
    assert_raise(IO::Buffer::InvalidatedError) { slice ^ mask }
    assert_raise(IO::Buffer::InvalidatedError) { ~slice }

    assert_raise(IO::Buffer::InvalidatedError) { slice.and!(mask) }
    assert_raise(IO::Buffer::InvalidatedError) { slice.or!(mask) }
    assert_raise(IO::Buffer::InvalidatedError) { slice.xor!(mask) }
