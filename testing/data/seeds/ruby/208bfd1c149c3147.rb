    str = "1234567890abcdefgh" * 5
    str.to_i(18).to_s(18).should == str
