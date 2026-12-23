    set = Set["one", "two", "three", "four", "five"].divide do |*xs|
      xs.size.should == 1
      xs.first.length
    end
    set.map { |x| x.to_a.sort }.sort.should == [["five", "four"], ["one", "two"], ["three"]]
