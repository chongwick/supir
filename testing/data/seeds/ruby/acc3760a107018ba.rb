    h = { a: 1, c: 3 }.compare_by_identity
    h.replace(b: 2, d: 4)
    h.compare_by_identity?.should == false
