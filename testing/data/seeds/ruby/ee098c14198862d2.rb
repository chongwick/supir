    "\u{1F88}".match(/[[:space:]]/).should == nil
    "\u{1FAD}".match(/[[:space:]]/).should == nil
    "\u{01C5}".match(/[[:space:]]/).should == nil
