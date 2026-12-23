    str = "1234567890" * 10
    str.to_i(10).to_s(10).should == str
