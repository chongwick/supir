    "\u{100}".match(/[[:punct:]]/).should == nil
    "\u{130}".match(/[[:punct:]]/).should == nil
    "\u{405}".match(/[[:punct:]]/).should == nil
