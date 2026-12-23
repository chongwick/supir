    a = Array.new(20, 1)
    a.shift
    a[0] = 2
    a.sort.last.should == 2
