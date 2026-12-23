    string = "ruby".encode("US-ASCII")
    symbol = string.to_sym

    symbol.to_s.encoding.should == Encoding::US_ASCII
