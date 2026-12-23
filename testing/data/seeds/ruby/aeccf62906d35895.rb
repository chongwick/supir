    "\x50".dup.encode!(Encoding::SHIFT_JIS).encoding.should == Encoding::SHIFT_JIS
    "x\00".dup.encode!(Encoding::UTF_8).encoding.should == Encoding::UTF_8
