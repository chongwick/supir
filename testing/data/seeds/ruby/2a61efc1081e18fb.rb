    assert_equal 8,  IO::Buffer.for("\xFF").bit_count
    # All zeros: no bits set
    assert_equal 0,  IO::Buffer.for("\x00").bit_count
    # Mixed: 0xFF (8) + 0x00 (0) + 0x0F (4) = 12
    assert_equal 12, IO::Buffer.for("\xFF\x00\x0F").bit_count
    # Subrange: offset=0, length=1 => 0xFF => 8
    assert_equal 8,  IO::Buffer.for("\xFF\x00\x0F").bit_count(0, 1)
    # Subrange: offset=1, length=1 => 0x00 => 0
    assert_equal 0,  IO::Buffer.for("\xFF\x00\x0F").bit_count(1, 1)
    # Subrange: offset=2, length=1 => 0x0F => 4
    assert_equal 4,  IO::Buffer.for("\xFF\x00\x0F").bit_count(2, 1)
    # Subrange: offset=1, length=2 => 0x00 + 0x0F = 4
    assert_equal 4,  IO::Buffer.for("\xFF\x00\x0F").bit_count(1, 2)
    # Empty buffer: 0
    assert_equal 0,  IO::Buffer.new(0).bit_count
    # 8-byte aligned: 8 bytes of 0xFF => 64 bits
    assert_equal 64, IO::Buffer.for("\xFF" * 8).bit_count
    # Cross 8-byte boundary: 9 bytes of 0xFF => 72 bits
    assert_equal 72, IO::Buffer.for("\xFF" * 9).bit_count
    # offset=0 with no length => defaults to full buffer:
    assert_equal 12, IO::Buffer.for("\xFF\x00\x0F").bit_count(0)
    # offset=1 with no length => 0x00 + 0x0F = 4:
    assert_equal 4,  IO::Buffer.for("\xFF\x00\x0F").bit_count(1)
    # Out-of-range raises
    assert_raise(ArgumentError) { IO::Buffer.for("\xFF").bit_count(0, 2) }
    assert_raise(ArgumentError) { IO::Buffer.for("\xFF").bit_count(1, 1) }
