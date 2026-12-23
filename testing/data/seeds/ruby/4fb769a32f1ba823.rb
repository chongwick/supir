    a = [1, 2, 3]
    sorted = a.sort
    sorted.should == a
    sorted.should_not.equal?(a)
