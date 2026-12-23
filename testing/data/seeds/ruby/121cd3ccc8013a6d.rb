    base = "EU currency is".dup.force_encoding(Encoding::US_ASCII)
    euro = "\u20AC"
    interp = "#{base} #{euro}"
    euro.ascii_only?.should == false
    base.ascii_only?.should == true
    interp.ascii_only?.should == false
