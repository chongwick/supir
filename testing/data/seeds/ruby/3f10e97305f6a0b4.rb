      m = Module.new { def meth; :m end }
      c = Class.new { def meth; :c end; prepend(m) }
      -> {
        c.send(:alias_method, :alias, :meth)
      }.should complain(/aliasing .*#meth defined in a prepended module .* is deprecated/)
      c.new.alias.should == :m
