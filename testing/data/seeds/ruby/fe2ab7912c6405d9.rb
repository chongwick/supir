    Encoding::Converter.asciicompat_encoding('UTF-16BE').should == Encoding::UTF_8
    Encoding::Converter.asciicompat_encoding("ISO-2022-JP").should == Encoding.find("stateless-ISO-2022-JP")
