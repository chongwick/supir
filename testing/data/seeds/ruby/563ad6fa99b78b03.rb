    str = "1234567890abcdefghijklmnopq" * 3
    str.to_i(27).to_s(27).should == str
