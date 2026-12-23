        "a-b".rstrip("a\\-b").should == ""
        "^".rstrip("\\^").should == ""
        "\\".rstrip("\\\\").should == ""
