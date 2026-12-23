    enum = Enumerator.product(1..2, ["A", "B"])
    enum.to_a.should == [[1, "A"], [1, "B"], [2, "A"], [2, "B"]]
