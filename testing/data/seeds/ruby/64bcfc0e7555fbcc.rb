    "a-b".count("a\\-b").should == 3
    "^".count("\\^").should == 1
    "\\".count("\\\\").should == 1
