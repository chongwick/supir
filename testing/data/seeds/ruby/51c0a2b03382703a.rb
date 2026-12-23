    "\u{100}".match(/[[:lower:]]/).should == nil
    "\u{130}".match(/[[:lower:]]/).should == nil
    "\u{405}".match(/[[:lower:]]/).should == nil
