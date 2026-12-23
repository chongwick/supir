    buffer = IO::Buffer.for("A" * 2048)
    # Maximum width is 1024
    hexdump = buffer.hexdump(0, 1024, 1024)
    assert_include hexdump, "0x00000000"
