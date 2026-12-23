    str = "".unpack("a*")[0]
    str.encoding.should == Encoding::BINARY
