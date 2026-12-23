    result = 'été'.gsub('t'.force_encoding(Encoding::US_ASCII), 'u')
    result.should == 'éué'
    result.encoding.should == Encoding::UTF_8
