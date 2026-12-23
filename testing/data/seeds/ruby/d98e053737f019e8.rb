    eval("__ENCODING__".dup.force_encoding("US-ASCII")).should == Encoding::US_ASCII
    eval("__ENCODING__".dup.force_encoding("BINARY")).should == Encoding::BINARY
