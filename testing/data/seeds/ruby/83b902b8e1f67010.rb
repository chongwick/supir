    str = "\xff".dup.force_encoding "us-ascii"
    str.valid_encoding?.should == false
    Regexp.quote("\xff").encoding.should == Encoding::BINARY
