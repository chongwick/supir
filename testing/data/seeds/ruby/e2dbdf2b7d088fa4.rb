    ec = Encoding::Converter.new(Encoding::UTF_8, Encoding::UTF_8_MAC)
    s = "\x80\x80\x80"
    dest = "".force_encoding(Encoding::UTF_8_MAC)

    ec.primitive_convert(s, dest)
    s.should == "\x80\x80"
    ec.primitive_convert(s, dest)
    s.should == "\x80"
    ec.primitive_convert(s, dest)
    s.should == ""
