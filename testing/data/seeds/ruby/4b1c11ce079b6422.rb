      m = Module.new do; end
      a = Module.new do; end
      b = Class.new do; end

      b.include(a)
      a.prepend(m)
      b.ancestors.take(4).should == [b, m, a, Object]

      b.prepend(m)
      b.ancestors.take(5).should == [m, b, m, a, Object]
