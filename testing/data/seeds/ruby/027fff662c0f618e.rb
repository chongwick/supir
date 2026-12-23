    orig = +"a"
    orig.setbyte 0, "b".ord
    copy = orig.dup
    orig.setbyte 0, "c".ord
    orig.should == "c"
    copy.should == "b"
