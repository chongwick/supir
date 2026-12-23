    chr = "\u{998}"
    chr.bytesize.should == 3
    chr.getbyte(0).should == 224
    chr.getbyte(1).should == 166
    chr.getbyte(2).should == 152
