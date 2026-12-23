    ofor = nil
    m = [1,2,3]
    n = 0
    eval <<~RUBY
      for ofor&.target in m
        n += 1
      end
    RUBY
    ofor.should == nil
    n.should == 3
