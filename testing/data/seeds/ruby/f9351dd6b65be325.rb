        "a-b".strip("a\\-b").should == ""
        "^".strip("\\^").should == ""
        "\\".strip("\\\\").should == ""
