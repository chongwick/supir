    "\u{1F88}".match(/[[:lower:]]/).should == nil
    "\u{1FAD}".match(/[[:lower:]]/).should == nil
    "\u{01C5}".match(/[[:lower:]]/).should == nil
