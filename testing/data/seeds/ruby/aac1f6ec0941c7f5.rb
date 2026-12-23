    str = "str".dup.force_encoding('UTF-8').unpack("A*")[0]
    str.encoding.should == Encoding::BINARY
