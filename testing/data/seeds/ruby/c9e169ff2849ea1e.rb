      "\u{200C}".match(/[[:word:]]/).to_a.should == ["\u{200C}"]
      "\u{200D}".match(/[[:word:]]/).to_a.should == ["\u{200D}"]
