    a = [0, 1, 2, 3, 4]
    iterated = []
    a.each { |x| iterated << x; a.pop if x.even? }
    iterated.should == [0, 1, 2]
