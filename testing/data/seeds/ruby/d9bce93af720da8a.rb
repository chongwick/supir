    str = "1234567890abcdefg" * 5
    str.to_i(17).to_s(17).should == str
