    set = Set["one", "two", "three", "four", "five"].divide do |x, y, z|
      y.should == nil
      z.should == nil
      x.length
    end
    set.map { |x| x.to_a.sort }.sort.should == [["five", "four"], ["one", "two"], ["three"]]
