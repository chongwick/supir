    str = "123450" * 16
    str.to_i(6).to_s(6).should == str
