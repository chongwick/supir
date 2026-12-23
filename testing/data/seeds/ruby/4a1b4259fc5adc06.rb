      h = Hash.new(1)
      h2 = h.to_h { |k, v| [k.to_s, v*v]}
      h2.default.should == nil
