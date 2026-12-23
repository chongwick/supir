    h = { a: 1, c: 3 }
    h2 = { b: 2, d: 4 }.compare_by_identity
    h.replace(h2)
    h.compare_by_identity?.should == true
