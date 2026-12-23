    "\u{FF41}".match(/[[:punct:]]/).should == nil
    "\u{1D484}".match(/[[:punct:]]/).should == nil
    "\u{E8}".match(/[[:punct:]]/).should == nil
