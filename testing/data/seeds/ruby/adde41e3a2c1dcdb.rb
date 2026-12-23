    buffer = IO::Buffer.for("Hello World")
    hexdump = buffer.hexdump
    assert_include hexdump, "Hello World"
    assert_include hexdump, "0x00000000"
