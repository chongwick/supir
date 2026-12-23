    "\u{100}".match(/[[:upper:]]/).to_a.should == ["\u{100}"]
    "\u{130}".match(/[[:upper:]]/).to_a.should == ["\u{130}"]
    "\u{405}".match(/[[:upper:]]/).to_a.should == ["\u{405}"]
