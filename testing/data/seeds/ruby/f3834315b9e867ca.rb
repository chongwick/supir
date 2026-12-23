    ec = Encoding::Converter.new("UTF-8", "UTF-16")
    src = "\u{1F600}"
    dst = "\0" * 64
    assert_equal(:destination_buffer_full, ec.primitive_convert(src, dst, 0, 4))
    assert_equal(4, dst.bytesize)
    assert_equal(:finished, ec.primitive_convert(src, dst, 4, 4))
    assert_equal("\xFE\xFF\xD8\x3D\xDE\x00", dst.b)
