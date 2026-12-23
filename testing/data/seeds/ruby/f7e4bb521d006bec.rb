    s = "こんにちは"
    s.encoding.should == Encoding::UTF_8
    sub = "xxxxxx"
    sub.force_encoding(Encoding::US_ASCII)

    result = s.bytesplice(0, 3, sub)
    result.should == "xxxxxxんにちは"
    result.encoding.should == Encoding::UTF_8

    s = "xxxxxx"
    s.force_encoding(Encoding::US_ASCII)
    sub = "こんにちは"
    sub.encoding.should == Encoding::UTF_8

    result = s.bytesplice(0, 3, sub)
    result.should == "こんにちはxxx"
    result.encoding.should == Encoding::UTF_8
