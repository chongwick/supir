    a = "\000 \000hello\000 \000"
    a.lstrip!
    a.should == "hello\000 \000"
