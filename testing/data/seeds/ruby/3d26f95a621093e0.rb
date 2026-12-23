    orig = "string"[0..100]
    clone = orig.clone
    orig[0] = 'x'
    orig.should == "xtring"
    clone.should == "string"
