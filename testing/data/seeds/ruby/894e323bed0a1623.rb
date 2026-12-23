    "\u{0660}".match(/[[:lower:]]/).should == nil
    "\u{FF12}".match(/[[:lower:]]/).should == nil
