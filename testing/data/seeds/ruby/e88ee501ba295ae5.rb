    result = 'abc'.force_encoding(Encoding::US_ASCII).gsub('é', 'è')
    result.should == 'abc'
    result.encoding.should == Encoding::US_ASCII
