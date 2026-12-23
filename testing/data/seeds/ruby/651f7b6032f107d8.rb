      enum = Enumerator::Product.new(1...1, ["A", "B"])
      enum.size.should == 0

      enum = Enumerator::Product.new(["A", "B"], 1...1)
      enum.size.should == 0
