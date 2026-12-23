    a = [1, 2, 3, 4, 5]
    iterated = []
    a.each { |x| iterated << x; a << x+5 if x.even? }
    iterated.should == [1, 2, 3, 4, 5, 7, 9]
