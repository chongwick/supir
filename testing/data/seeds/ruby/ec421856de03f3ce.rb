    "\x04\x03\x02\x01".dup.force_encoding("UTF-32LE").length.should == 1
    "\x01\x02\x03\x04".dup.force_encoding("UTF-32BE").length.should == 1
