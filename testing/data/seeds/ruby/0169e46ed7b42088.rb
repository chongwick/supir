    str = "1234567890abcdefghijkl" * 4
    str.to_i(22).to_s(22).should == str
