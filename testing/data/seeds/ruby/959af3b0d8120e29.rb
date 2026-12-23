    string = 'abc'.force_encoding(Encoding::US_ASCII)

    result = string.gsub!('é', 'è')

    result.should == nil
    string.should == 'abc'
    string.encoding.should == Encoding::US_ASCII
