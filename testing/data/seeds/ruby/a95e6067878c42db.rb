    code = "# encoding: BINARY\n__ENCODING__".dup.force_encoding("US-ASCII")
    eval(code).should == Encoding::BINARY

    code = "# encoding: us-ascii\n__ENCODING__".dup.force_encoding("BINARY")
    eval(code).should == Encoding::US_ASCII
