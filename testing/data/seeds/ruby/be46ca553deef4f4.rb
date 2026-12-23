    "\u{0660}".match(/[[:punct:]]/).should == nil
    "\u{FF12}".match(/[[:punct:]]/).should == nil
