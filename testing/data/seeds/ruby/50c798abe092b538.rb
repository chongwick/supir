    "aa--bb".squeeze("a\\-b").should == "a-b"
    "^^".squeeze("\\^").should == "^"
    "\\\\".squeeze("\\\\").should == "\\"
