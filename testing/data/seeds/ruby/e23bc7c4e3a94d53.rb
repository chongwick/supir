    "\u{FF41}".match(/[[:lower:]]/).to_a.should == ["\u{FF41}"]
    "\u{1D484}".match(/[[:lower:]]/).to_a.should == ["\u{1D484}"]
    "\u{E8}".match(/[[:lower:]]/).to_a.should == ["\u{E8}"]
