    "\u{0660}".match(/[[:print:]]/).to_a.should == ["\u{0660}"]
    "\u{FF12}".match(/[[:print:]]/).to_a.should == ["\u{FF12}"]
