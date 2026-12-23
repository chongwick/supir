    "\u{0660}".match(/[[:xdigit:]]/).should == nil
    "\u{FF12}".match(/[[:xdigit:]]/).should == nil
