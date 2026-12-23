    str = "abcdefg"
    str[-5..3] = "xyz"
    str.should == "abxyzefg"
