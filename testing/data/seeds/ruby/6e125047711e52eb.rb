    str = "1234567890abcdefghijk" * 4
    str.to_i(21).to_s(21).should == str
