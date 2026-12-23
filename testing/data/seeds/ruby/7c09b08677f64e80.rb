    str = "1234567890abcdefghij" * 5
    str.to_i(20).to_s(20).should == str
