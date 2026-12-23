      pr = proc { |h, k| h[k] = [] }
      h = Hash.new(&pr)
      h2 = h.to_h { |k, v| [k.to_s, v*v]}
      h2.default_proc.should == nil
