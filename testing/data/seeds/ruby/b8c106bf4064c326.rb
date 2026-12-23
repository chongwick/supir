    set = Set["one", "two", "three", "four", "five"].divide { |x| x.length }
    set.map { |x| x.to_a.sort }.sort.should == [["five", "four"], ["one", "two"], ["three"]]
