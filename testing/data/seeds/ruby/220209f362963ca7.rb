    a = "\000 goodbye \000"
    a.rstrip!
    a.should == "\000 goodbye"
