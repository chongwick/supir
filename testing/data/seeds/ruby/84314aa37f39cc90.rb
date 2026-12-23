    ec = Encoding::Converter.new('ASCII','Big5')
    ec.source_encoding.should == Encoding::US_ASCII

    ec = Encoding::Converter.new('Shift_JIS','EUC-JP')
    ec.source_encoding.should == Encoding::SHIFT_JIS
