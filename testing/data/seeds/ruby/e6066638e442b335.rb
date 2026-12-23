      m = Module.new { def meth; :m end }
      c = Class.new { def meth; :c end; prepend(m); alias_method :alias, :meth }
      c.new.alias.should == :m
