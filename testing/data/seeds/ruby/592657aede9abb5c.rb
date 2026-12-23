    "(\xFF".succ.should == ")\x00"
    "`\xFF".succ.should == "a\x00"
    "<\xFF\xFF".succ.should == "=\x00\x00"
