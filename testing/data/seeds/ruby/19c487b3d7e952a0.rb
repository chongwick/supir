    str = "abcde"
    str[0..-1] = "hg"
    str.should == "hg"
