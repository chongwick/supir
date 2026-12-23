    three = "\u{8082}"
    three.bytesize.should == 3
    four = "\u{77082}"
    four.bytesize.should == 4
    "#{three}#{four}".chr.should == three
