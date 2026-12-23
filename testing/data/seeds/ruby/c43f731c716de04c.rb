    "\xF4\x90\x80\x80".length.should == 4
    "a\xF4\x90\x80\x80b".length.should == 6
    "é\xF4\x90\x80\x80è".length.should == 6
