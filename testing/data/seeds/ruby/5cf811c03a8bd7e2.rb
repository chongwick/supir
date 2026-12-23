    "؈".unpack("CC").should == [216, 136]
    "؈".unpack("CC", offset: 1).should == [136, nil]
