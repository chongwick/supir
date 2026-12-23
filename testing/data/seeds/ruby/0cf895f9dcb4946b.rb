    set = Set[:a, :b, :c, :d, :e, :f]
    set.each do |_m|
      -> { set.replace(Set[1, 2, 3]) }.should.raise(RuntimeError, /iteration/)
    end
    set.should == Set[:a, :b, :c, :d, :e, :f]
