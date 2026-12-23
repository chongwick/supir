    str = "abc"
    str[0...4] = "uvwxyz"
    str.should == "uvwxyz"
