        "ello".lstrip("aeiou", "^e").should == "ello"
        "hello".lstrip("^o").should == "o"
