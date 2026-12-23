    inner = IO::Buffer.new(IO::Buffer::PAGE_SIZE)
    mask_slice = inner.slice(0, 8)
    inner.free

    source = IO::Buffer.for("ABCDEFGH")
    assert_raise(IO::Buffer::InvalidatedError) { source & mask_slice }
    assert_raise(IO::Buffer::InvalidatedError) { source | mask_slice }
    assert_raise(IO::Buffer::InvalidatedError) { source ^ mask_slice }

    source = source.dup
    assert_raise(IO::Buffer::InvalidatedError) { source.and!(mask_slice) }
    assert_raise(IO::Buffer::InvalidatedError) { source.or!(mask_slice) }
    assert_raise(IO::Buffer::InvalidatedError) { source.xor!(mask_slice) }
