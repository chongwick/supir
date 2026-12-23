      mod = Module.new
      clone = mod.clone
      klass = Class.new { include clone }

      mod.descendants.should_not.include?(klass)
      clone.descendants.should.include?(klass)
