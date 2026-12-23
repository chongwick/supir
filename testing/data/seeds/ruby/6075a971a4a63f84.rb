    chr = "\u{998}"
    chr.bytesize.should == 3
    chr.setbyte(2, 150)
    chr.should == "\xe0\xa6\x96"
