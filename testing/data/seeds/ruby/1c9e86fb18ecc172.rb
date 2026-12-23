      klass = Class.allocate
      klass.constants.should_not == nil
      klass.methods.should_not == nil
