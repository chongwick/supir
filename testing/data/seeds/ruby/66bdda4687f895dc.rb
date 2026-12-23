    "\u{0660}".match(/[[:upper:]]/).should == nil
    "\u{FF12}".match(/[[:upper:]]/).should == nil
