    result = 'abc'.force_encoding(Encoding::US_ASCII).sub('é', 'è')
    result.should == 'abc'
    result.encoding.should == Encoding::US_ASCII
