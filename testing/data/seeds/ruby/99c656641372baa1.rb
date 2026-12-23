    ary = []
    h = { "a" => 1, "b" => 2, "c" => 3 }
    h.each_pair { |k,| ary << k }
    ary.sort.should == ["a", "b", "c"]
