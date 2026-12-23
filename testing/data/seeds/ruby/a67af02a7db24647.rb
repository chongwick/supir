    enum = Enumerator.product(1..2)
    enum.to_a.should == [[1], [2]]

    enum = Enumerator.product(1..2, ["A"])
    enum.to_a.should == [[1, "A"], [2, "A"]]

    enum = Enumerator.product(1..2, ["A"], ["B"])
    enum.to_a.should == [[1, "A", "B"], [2, "A", "B"]]

    enum = Enumerator.product(2..3, ["A"], ["B"], ["C"])
    enum.to_a.should == [[2, "A", "B", "C"], [3, "A", "B", "C"]]
