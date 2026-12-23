    "\u{1F88}".match(/[[:print:]]/).to_a.should == ["\u{1F88}"]
    "\u{1FAD}".match(/[[:print:]]/).to_a.should == ["\u{1FAD}"]
    "\u{01C5}".match(/[[:print:]]/).to_a.should == ["\u{01C5}"]
