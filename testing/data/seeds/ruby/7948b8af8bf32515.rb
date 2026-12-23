    h = { 1 => "1", 2 => "2", 3 => "3", 4 => "4" }

    h.size.times do |i|
      h[h.keys[i]].should == h.values[i]
    end
