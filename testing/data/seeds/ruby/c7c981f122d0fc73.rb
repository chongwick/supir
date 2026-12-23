      h = { a: 9, c: 4 }.compare_by_identity
      h2 = h.to_h { |k, v| [k.to_s, v*v]}
      h2.compare_by_identity?.should == false
