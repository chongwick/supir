    "\u{201D}".match(/[[:punct:]]/).to_a.should == ["\u{201D}"]
    "\u{00BB}".match(/[[:punct:]]/).to_a.should == ["\u{00BB}"]
