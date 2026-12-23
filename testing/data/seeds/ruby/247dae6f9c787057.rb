    "".bytesplice(0, 0, "", 0, 0).should == ""
    "".bytesplice(0, 0, "xxx", 0, 1).should == "x"
