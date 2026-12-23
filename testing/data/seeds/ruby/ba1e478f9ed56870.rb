    ec = Encoding::Converter.new(Encoding::UTF_8, Encoding::UTF_8_MAC)
    s = "\xC3\xA1\x80\x80\xC3\xA1".force_encoding("utf-8")
    dest = "".force_encoding("utf-8")
    ec.primitive_convert(s, dest)

    s.should == "\x80\xC3\xA1".force_encoding("utf-8")
