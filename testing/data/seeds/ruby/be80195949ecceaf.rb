    str = "12345670" * 12
    str.to_i(8).to_s(8).should == str
