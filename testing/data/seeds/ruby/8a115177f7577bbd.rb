    ec = Encoding::Converter.new('ASCII','Big5')
    ec.destination_encoding.should == Encoding::BIG5

    ec = Encoding::Converter.new('SJIS','EUC-JP')
    ec.destination_encoding.should == Encoding::EUC_JP
