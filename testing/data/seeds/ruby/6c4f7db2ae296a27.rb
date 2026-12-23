    str = "1234560" * 14
    str.to_i(7).to_s(7).should == str
