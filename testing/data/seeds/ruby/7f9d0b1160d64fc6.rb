    str = "ありがとう"
    str[-3...-2] = "ga"
    str.should == "ありgaとう"
