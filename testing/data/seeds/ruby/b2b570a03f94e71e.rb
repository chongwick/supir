    h = { a: 9, c: 4 }.compare_by_identity
    h2 = h.transform_values(&:succ)
    h2.compare_by_identity?.should == true
