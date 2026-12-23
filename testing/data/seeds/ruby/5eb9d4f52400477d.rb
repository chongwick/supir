      m = Module.new { def meth; :m end }
      c = Class.new { prepend(m); alias_method :alias, :meth }
      c.instance_method(:alias).owner.should == c
