    h = { a: 9, c: 4 }.compare_by_identity
    h2 = h.merge(b: 1, d: 2)
    h2.compare_by_identity?.should == true
