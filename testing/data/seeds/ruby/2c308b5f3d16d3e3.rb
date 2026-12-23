    string = 'été'
    pattern = 't'.force_encoding(Encoding::US_ASCII)

    result = string.gsub!(pattern, 'u')

    result.should == string
    string.should == 'éué'
    string.encoding.should == Encoding::UTF_8
