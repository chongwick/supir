    internal = Encoding.default_internal
    Encoding.default_internal = nil
    Encoding::Converter.asciicompat_encoding('internal').should == nil
    Encoding.default_internal = internal
