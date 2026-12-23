    "\u{FF41}".match(/[[:space:]]/).should == nil
    "\u{1D484}".match(/[[:space:]]/).should == nil
    "\u{E8}".match(/[[:space:]]/).should == nil
