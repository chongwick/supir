    ec = Encoding::Converter.new("EUC-JP", "ISO-8859-1")
    ec.convert("\xa4")
    -> { ec.finish }.should.raise(Encoding::InvalidByteSequenceError)
    ec.primitive_errinfo.should == [:incomplete_input, "EUC-JP", "UTF-8", "\xA4", ""]
