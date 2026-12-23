    a = [1, 2]
    iterated = []
    a.each { |x| iterated << x; a.unshift(0) if a.size == 2 }
    iterated.should == [1, 1, 2]
