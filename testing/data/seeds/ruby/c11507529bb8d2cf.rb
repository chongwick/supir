    str = "1234567890abcde" * 6
    str.to_i(15).to_s(15).should == str
