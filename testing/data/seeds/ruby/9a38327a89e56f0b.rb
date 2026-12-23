    "\u{1F88}".match(/[[:punct:]]/).should == nil
    "\u{1FAD}".match(/[[:punct:]]/).should == nil
    "\u{01C5}".match(/[[:punct:]]/).should == nil
