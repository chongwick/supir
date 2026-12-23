    str = "1234567890abcdefghijklm" * 4
    str.to_i(23).to_s(23).should == str
