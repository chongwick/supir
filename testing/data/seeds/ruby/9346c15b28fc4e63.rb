    "\u{FF41}".match(/[[:word:]]/).to_a.should == ["\u{FF41}"]
    "\u{1D484}".match(/[[:word:]]/).to_a.should == ["\u{1D484}"]
    "\u{E8}".match(/[[:word:]]/).to_a.should == ["\u{E8}"]
