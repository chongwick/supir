    h = { a: 9, c: 4 }.compare_by_identity
    h2 = { b: 1, d: 2 }.merge(h)
    h2.compare_by_identity?.should == false
