    enum = Enumerator.product(1.., ["A", "B"])
    enum.take(5).should == [[1, "A"], [1, "B"], [2, "A"], [2, "B"], [3, "A"]]
    enum.size.should == Float::INFINITY
