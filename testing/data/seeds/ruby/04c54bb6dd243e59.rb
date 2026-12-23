    str = "123456780" * 11
    str.to_i(9).to_s(9).should == str
