    str = "abcd"
    str[-1..-4] = "x"
    str.should == "abcxd"
