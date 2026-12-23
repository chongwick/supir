    a = "a"
    b1 = "b"
    b2 = b1.dup

    set = Set.new
    set.compare_by_identity
    set.merge([a, a, b1, b2])
    set.to_a.sort.should == [a, b1, b2].sort
