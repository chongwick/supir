    "\x00\xd8".dup.force_encoding("UTF-16LE").length.should == 1
    "\xd8\x00".dup.force_encoding("UTF-16BE").length.should == 1
