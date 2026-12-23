    ec = Encoding::Converter.new("CP51932", "CP50220")
    src = "\x8E\xB6\x8E\xE0"
    dst = "\0" * 64
    assert_equal(:destination_buffer_full, ec.primitive_convert(src, dst, 0, 8))
    assert_equal(8, dst.bytesize)
    assert_equal(:finished, ec.primitive_convert(src, dst, 8, 8))
    assert_equal("\e$B\x25\x2B\e(I\x60\e(B", dst.b)

    ec = Encoding::Converter.new("CP51932", "CP50220")
    src = "\x8E\xB6"
    dst = "\0" * 64
    assert_equal(:destination_buffer_full, ec.primitive_convert(src, dst, 0, 5))
    assert_equal(5, dst.bytesize)
    assert_equal(:finished, ec.primitive_convert(src, dst, 5, 5))
    assert_equal("\e$B\x25\x2B\e(B", dst.b)
