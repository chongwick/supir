    "yellow moon".encode("US-ASCII").squeeze.encoding.should == Encoding::US_ASCII
    "yellow moon".encode("US-ASCII").squeeze("a").encoding.should == Encoding::US_ASCII
