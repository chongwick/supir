    str = "1234567890ab" * 8
    str.to_i(12).to_s(12).should == str
