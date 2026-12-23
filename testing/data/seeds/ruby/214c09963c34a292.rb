    "\u{100}".match(/[[:print:]]/).to_a.should == ["\u{100}"]
    "\u{130}".match(/[[:print:]]/).to_a.should == ["\u{130}"]
    "\u{405}".match(/[[:print:]]/).to_a.should == ["\u{405}"]
