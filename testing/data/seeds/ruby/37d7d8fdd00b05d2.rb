    for a in [6]
      for b in [7]
        c = a * b
      end
    end
    local_variables.sort.should == [:a, :b, :c]
    c.should == 42
