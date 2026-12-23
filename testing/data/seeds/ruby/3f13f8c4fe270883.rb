        "a-b".lstrip("a\\-b").should == ""
        "^".lstrip("\\^").should == ""
        "\\".lstrip("\\\\").should == ""
