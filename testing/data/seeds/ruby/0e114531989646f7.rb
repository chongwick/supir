    strings = "hello world".encode("US-ASCII").split(" ")

    strings[0].encoding.should == Encoding::US_ASCII
    strings[1].encoding.should == Encoding::US_ASCII
