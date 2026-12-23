    str = "1234567890abcdefghijklmn" * 4
    str.to_i(24).to_s(24).should == str
