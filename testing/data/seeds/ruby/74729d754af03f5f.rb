    str = "ありがとう"
    str[2...3] = "ga"
    str.should == "ありgaとう"
