        "ello".strip("aeiou", "^e").should == "ell"
        "hello".strip("^o").should == "o"
