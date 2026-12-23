    string = "hello".dup.force_encoding(Encoding::US_ASCII)

    result = string.rpartition("é")

    result.should == ["", "", "hello"]
    result[0].encoding.should == Encoding::US_ASCII
    result[1].encoding.should == Encoding::US_ASCII
    result[2].encoding.should == Encoding::US_ASCII
