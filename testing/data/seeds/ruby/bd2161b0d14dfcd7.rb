    "".bytesplice(0..0, "", 0..0).should == ""
    "".bytesplice(0..0, "xyz", 0..1).should == "xy"
