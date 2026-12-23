    h = { a: 9, c: 4 }.compare_by_identity
    h2 = h.select { |k, _| k == :a }
    h2.compare_by_identity?.should == true
