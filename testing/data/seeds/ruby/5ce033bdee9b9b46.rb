        "  hello  ".lstrip(" ").should == "hello  "
        "llo".lstrip("lo", "l").should == "o"
        "hello".lstrip("ho", "h").should == "ello"
        "hell yeah".lstrip("").should == "hell yeah"
