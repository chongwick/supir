    s = "\xDF".dup.force_encoding(Encoding::UTF_8)
    s.valid_encoding?.should == false
    -> { s.codepoints }.should.raise(ArgumentError)
