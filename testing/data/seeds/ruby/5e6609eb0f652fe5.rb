    h = { a: 1, b: 2, c: 3, d: 5 }
    keys = []
    values = []

    h.each_pair do |k, v|
      keys << k
      values << v
    end

    keys.should == h.keys
    values.should == h.values
