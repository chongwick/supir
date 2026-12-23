    str = "abcde"
    str["cd"] = ""
    str.should == "abe"
