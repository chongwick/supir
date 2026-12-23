    str = "abcde"
    str["cd"] = "ghi"
    str.should == "abghie"
