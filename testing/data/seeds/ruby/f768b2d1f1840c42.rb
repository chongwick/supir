    Encoding.default_external = Encoding::SHIFT_JIS
    Encoding.default_external.should == Encoding::SHIFT_JIS
    Encoding.find('external').should == Encoding::SHIFT_JIS
