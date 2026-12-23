      "hello".dup.force_encoding(Encoding::US_ASCII).ascii_only?.should == true
      "hello".encode(Encoding::US_ASCII).ascii_only?.should == true
