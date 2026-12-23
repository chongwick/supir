    a = "\000 goodbye \000"
    a.strip!
    a.should == "goodbye"
