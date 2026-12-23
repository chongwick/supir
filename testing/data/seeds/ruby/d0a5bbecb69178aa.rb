    h = { a: 1, b: 2 }
    visited = []
    h.each_pair { |k, v|
      visited << k
      h.delete(k)
    }
    visited.should == [:a, :b]
    h.should == {}
