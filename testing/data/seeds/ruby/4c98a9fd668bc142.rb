    "\u3042".byteslice(1).should == "\x81".dup.force_encoding("UTF-8")
    "\u3042".byteslice(1, 2).should == "\x81\x82".dup.force_encoding("UTF-8")
    "\u3042".byteslice(1..2).should == "\x81\x82".dup.force_encoding("UTF-8")
    "\u3042".byteslice(-1).should == "\x82".dup.force_encoding("UTF-8")
