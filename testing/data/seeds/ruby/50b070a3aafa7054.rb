    "\u{100}".match(/[[:space:]]/).should == nil
    "\u{130}".match(/[[:space:]]/).should == nil
    "\u{405}".match(/[[:space:]]/).should == nil
