    "\u{0660}".match(/[[:graph:]]/).to_a.should == ["\u{0660}"]
    "\u{FF12}".match(/[[:graph:]]/).to_a.should == ["\u{FF12}"]
