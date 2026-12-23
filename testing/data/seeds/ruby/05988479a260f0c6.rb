    str = "1234567890abcdefghijklmno" * 4
    str.to_i(25).to_s(25).should == str
