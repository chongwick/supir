    h = { a: 5, b: 2 }
    h.delete(:b).should == 2
    h.should == { a: 5 }
