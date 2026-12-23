    "\u{0660}".match(/[[:digit:]]/).to_a.should == ["\u{0660}"]
    "\u{FF12}".match(/[[:digit:]]/).to_a.should == ["\u{FF12}"]
