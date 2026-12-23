    "؈".unpack("CC").should == [216, 136]
    "؈".unpack1("C").should == 216
    "؈".unpack1("C", offset: 1).should == 136
