    str = "1234567890abc" * 7
    str.to_i(13).to_s(13).should == str
