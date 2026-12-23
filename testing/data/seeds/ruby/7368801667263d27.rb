    assert_raise(ArgumentError) { Marshal.load("\x04\x08C:\x0bString/\x06a\x00".b) }
    assert_raise(ArgumentError) { Marshal.load("\x04\x08C:\x0aArray/\x06a\x00".b) }
