    str = "1234567890abcdefghijklmnop" * 3
    str.to_i(26).to_s(26).should == str
