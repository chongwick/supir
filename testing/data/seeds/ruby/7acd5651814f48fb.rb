    ec = Encoding::Converter.new("UTF-8", "UTF-32")
    src = "A"
    dst = "\0" * 64
    assert_equal(:destination_buffer_full, ec.primitive_convert(src, dst, 0, 4))
    assert_equal(4, dst.bytesize)
    assert_equal(:finished, ec.primitive_convert(src, dst, 4, 4))
    assert_equal("\x00\x00\xFE\xFF\x00\x00\x00A", dst.b)
