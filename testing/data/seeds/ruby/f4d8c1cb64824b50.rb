    str = "1234567890abcdefghijklmnopqr" * 3
    str.to_i(28).to_s(28).should == str
