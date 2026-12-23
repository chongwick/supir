    str = "1234567890a" * 9
    str.to_i(11).to_s(11).should == str
