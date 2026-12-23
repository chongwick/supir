    str = "12340" * 20
    str.to_i(5).to_s(5).should == str
