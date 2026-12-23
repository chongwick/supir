    s = "abc\xDF".force_encoding(Encoding::UTF_8)
    s.valid_encoding?.should == false
    -> { s.rstrip! }.should.raise(Encoding::CompatibilityError)

    s = "abc\xDF   ".force_encoding(Encoding::UTF_8)
    s.valid_encoding?.should == false
    -> { s.rstrip! }.should.raise(Encoding::CompatibilityError)
