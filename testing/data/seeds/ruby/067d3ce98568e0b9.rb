        "  hello  ".rstrip(" ").should == "  hello"
        "llo".rstrip("o", "lo").should == "ll"
        "hell yeah".rstrip("").should == "hell yeah"
