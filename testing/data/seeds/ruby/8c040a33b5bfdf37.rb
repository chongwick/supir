    "\u{100}".match(/[[:word:]]/).to_a.should == ["\u{100}"]
    "\u{130}".match(/[[:word:]]/).to_a.should == ["\u{130}"]
    "\u{405}".match(/[[:word:]]/).to_a.should == ["\u{405}"]
