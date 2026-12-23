    set = Set[:a, :b]
    set.each do |_m|
      -> { set.merge([1, 2]) }.should.raise(RuntimeError, /iteration/)
    end
