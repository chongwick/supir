    "\u{0660}".match(/[[:space:]]/).should == nil
    "\u{FF12}".match(/[[:space:]]/).should == nil
