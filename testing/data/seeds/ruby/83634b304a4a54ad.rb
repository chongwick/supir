    buffer = IO::Buffer.for("A" * 64)
    hexdump = buffer.hexdump(0, 64, 32)
    assert_include hexdump, "0x00000000"
    assert_include hexdump, "0x00000020"
