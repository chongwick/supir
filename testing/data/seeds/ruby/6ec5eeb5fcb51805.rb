    "\u{1F88}".match(/[[:upper:]]/).should == nil
    "\u{1FAD}".match(/[[:upper:]]/).should == nil
    "\u{01C5}".match(/[[:upper:]]/).should == nil
