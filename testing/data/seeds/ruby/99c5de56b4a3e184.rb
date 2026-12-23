      chr = 128.chr
      chr.encoding.should == Encoding::BINARY
      chr.ascii_only?.should == false
