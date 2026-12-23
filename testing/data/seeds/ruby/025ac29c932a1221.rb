    elems = []
    enum = Enumerator.product(1..2, ["X", "Y"]) { elems << _1 }

    elems.should == [[1, "X"], [1, "Y"], [2, "X"], [2, "Y"]]
