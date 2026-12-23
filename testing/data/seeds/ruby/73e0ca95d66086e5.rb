    a = []
    (1..3).reverse_each { |i| a << i }
    a.should == [3, 2, 1]

    a = []
    (1...3).reverse_each { |i| a << i }
    a.should == [2, 1]
