    pattern = "o".dup.force_encoding(Encoding::US_ASCII)

    result = "héllo world".rpartition(pattern)

    result.should == ["héllo w", "o", "rld"]
    result[0].encoding.should == Encoding::UTF_8
    result[1].encoding.should == Encoding::US_ASCII
    result[2].encoding.should == Encoding::UTF_8
