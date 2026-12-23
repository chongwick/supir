    str = "".unpack("u")[0]
    str.encoding.should == Encoding::BINARY

    str = "1".dup.force_encoding('UTF-8').unpack("u")[0]
    str.encoding.should == Encoding::BINARY
