    Regexp.union(/abc/e, /def/e).encoding.should == Encoding::US_ASCII
    Regexp.union(/abc/n, /def/n).encoding.should == Encoding::US_ASCII
    Regexp.union(/abc/s, /def/s).encoding.should == Encoding::US_ASCII
    Regexp.union(/abc/u, /def/u).encoding.should == Encoding::US_ASCII
