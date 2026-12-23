    assert_equal("\x00", [0].pack("R"))
    assert_equal("\x01", [1].pack("R"))
    assert_equal("\x7f", [127].pack("R"))
    assert_equal("\x80\x01", [128].pack("R"))
    assert_equal("\xff\x7f", [0x3fff].pack("R"))
    assert_equal("\x80\x80\x01", [0x4000].pack("R"))
    assert_equal("\xff\xff\xff\xff\x0f", [0xffffffff].pack("R"))
    assert_equal("\x80\x80\x80\x80\x10", [0x100000000].pack("R"))
    assert_equal("\xff\xff\xff\xff\xff\xff\xff\xff\xff\x01", [0xffff_ffff_ffff_ffff].pack("R"))
    assert_equal("\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\x1f", [0xffff_ffff_ffff_ffff_ffff_ffff].pack("R"))

    # Multiple values
    assert_equal("\x01\x02", [1, 2].pack("R*"))
    assert_equal("\x7f\x80\x01", [127, 128].pack("R*"))

    # Negative numbers should raise an error
    assert_raise(ArgumentError) { [-1].pack("R") }
    assert_raise(ArgumentError) { [-100].pack("R") }

    # Unpack tests
    assert_equal([0], "\x00".unpack("R"))
    assert_equal([1], "\x01".unpack("R"))
    assert_equal([127], "\x7f".unpack("R"))
    assert_equal([128], "\x80\x01".unpack("R"))
    assert_equal([0x3fff], "\xff\x7f".unpack("R"))
    assert_equal([0x4000], "\x80\x80\x01".unpack("R"))
    assert_equal([0xffffffff], "\xff\xff\xff\xff\x0f".unpack("R"))
    assert_equal([0x100000000], "\x80\x80\x80\x80\x10".unpack("R"))
    assert_equal([0xffff_ffff_ffff_ffff], "\xff\xff\xff\xff\xff\xff\xff\xff\xff\x01".unpack("R"))
    assert_equal([0xffff_ffff_ffff_ffff_ffff_ffff].pack("R"), "\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\xff\x1f")

    # Multiple values
    assert_equal([1, 2], "\x01\x02".unpack("R*"))
    assert_equal([127, 128], "\x7f\x80\x01".unpack("R*"))

    # Round-trip test
    values = [0, 1, 127, 128, 0x3fff, 0x4000, 0xffffffff, 0x100000000]
    assert_equal(values, values.pack("R*").unpack("R*"))
