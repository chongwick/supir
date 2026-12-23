    utf16_str = "UtéF16".encode(Encoding::UTF_16LE)
    sym = utf16_str.to_sym
    sym.encoding.should == Encoding::UTF_16LE
    sym.to_s.should == utf16_str
