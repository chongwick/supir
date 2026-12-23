    str = "10" * 50
    str.to_i(2).to_s(2).should == str
