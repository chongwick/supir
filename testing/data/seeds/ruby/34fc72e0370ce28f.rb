    str = "1234567890abcd" * 7
    str.to_i(14).to_s(14).should == str
