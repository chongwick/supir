    "\u{1F88}".match(/[[:word:]]/).to_a.should == ["\u{1F88}"]
    "\u{1FAD}".match(/[[:word:]]/).to_a.should == ["\u{1FAD}"]
    "\u{01C5}".match(/[[:word:]]/).to_a.should == ["\u{01C5}"]
