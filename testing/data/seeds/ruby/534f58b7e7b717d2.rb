    "\x00".match(/[[:ascii:]]/).to_a.should == ["\x00"]
    "\x7F".match(/[[:ascii:]]/).to_a.should == ["\x7F"]
