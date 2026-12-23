    "\u{56db}\u{56db}\u{6708}\u{6708}".squeeze("\u{6708}").should == "\u{56db}\u{56db}\u{6708}"
    "\u{56db}\u{56db}\u{6708}\u{6708}".squeeze("\u{56db}").should == "\u{56db}\u{6708}\u{6708}"
    "\u{56db}\u{56db}\u{6708}\u{6708}".squeeze("\u{56db}\u{6708}").should == "\u{56db}\u{6708}"
