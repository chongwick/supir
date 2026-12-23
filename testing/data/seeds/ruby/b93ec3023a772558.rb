    "\u{FF10}".match(/[[:word:]]/).to_a.should == ["\u{FF10}"]
    "\u{096C}".match(/[[:word:]]/).to_a.should == ["\u{096C}"]
