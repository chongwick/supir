    "\x00hello".lstrip.should == "hello"
    "\000 \000hello\000 \000".lstrip.should == "hello\000 \000"
