    str = "1234567890abcdef" * 6
    str.to_i(16).to_s(16).should == str
