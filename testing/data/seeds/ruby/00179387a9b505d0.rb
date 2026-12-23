    s = "\xDFabc".force_encoding(Encoding::UTF_8)
    s.valid_encoding?.should == false
    -> { s.lstrip! }.should.raise(ArgumentError)

    s = "   \xDFabc".force_encoding(Encoding::UTF_8)
    s.valid_encoding?.should == false
    -> { s.lstrip! }.should.raise(ArgumentError)
