    str = "1234567890abcdefghi" * 5
    str.to_i(19).to_s(19).should == str
