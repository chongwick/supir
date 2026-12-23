    Encoding::Converter.asciicompat_encoding('ASCII').should == nil
    Encoding::Converter.asciicompat_encoding('UTF-8').should == nil
