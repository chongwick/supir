    str = "abc".dup.force_encoding("euc-jp")
    Regexp.quote(str).encoding.should == Encoding::US_ASCII
