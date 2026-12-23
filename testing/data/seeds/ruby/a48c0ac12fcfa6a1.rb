    a = [1, 2, 3]
    i = 0

    enum = Enumerator.new do |y|
      while i < a.size
        y << a[i]
        i += 1
      end
    end

    Enumerator.product(['a', 'b'], enum).to_a.should == [["a", 1], ["a", 2], ["a", 3]]
