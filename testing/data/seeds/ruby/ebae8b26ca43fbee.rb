    object = Object.new
    def object.each_entry
      yield 1
      yield 2
    end

    enum = Enumerator.product(object, ["A", "B"])
    enum.to_a.should == [[1, "A"], [1, "B"], [2, "A"], [2, "B"]]
