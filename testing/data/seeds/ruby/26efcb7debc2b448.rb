    s = "こんにちは"
    s.encoding.should == Encoding::UTF_8
    sub = "goodbye"
    sub.force_encoding(Encoding::US_ASCII)

    result = s.bytesplice(3, 3, sub, 0, 3)
    result.should == "こgooにちは"
    result.encoding.should == Encoding::UTF_8

    s = "hello"
    s.force_encoding(Encoding::US_ASCII)
    sub = "こんにちは"
    sub.encoding.should == Encoding::UTF_8

    result = s.bytesplice(1, 2, sub, 3, 3)
    result.should == "hんlo"
    result.encoding.should == Encoding::UTF_8
