    "\u{FF41}".match(/[[:upper:]]/).should == nil
    "\u{1D484}".match(/[[:upper:]]/).should == nil
    "\u{E8}".match(/[[:upper:]]/).should == nil
