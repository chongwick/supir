    str = "abc"
    str[1..-4] = "x"
    str.should == "axbc"
