    object1 = Object.new
    def object1.each_entry
      yield 1
      yield 2
    end

    object2 = Object.new
    def object2.each_entry
      yield :a
      yield :b
    end

    enum = Enumerator::Product.new(object1, object2)
    acc = []
    enum.each { |e| acc << e }
    acc.should == [[1, :a], [1, :b], [2, :a], [2, :b]]
