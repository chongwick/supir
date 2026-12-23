    ec = Encoding::Converter.new("utf-16le", "iso-8859-1")
    src = +"\x00\xd8\x61\x00"
    dst = +""
    ec.primitive_convert(src, dst).should == :invalid_byte_sequence
    ec.primitive_errinfo.should == [:invalid_byte_sequence, "UTF-16LE", "UTF-8", "\x00\xD8", "a\x00"]
    ec.putback(2).should == "a\x00".dup.force_encoding("utf-16le")
    ec.putback.should == ""
