    binary_string = "binarí".b
    sym = binary_string.to_sym
    sym.encoding.should == Encoding::BINARY
    sym.to_s.should == binary_string
