    c = Class.new
    [:@@no_class_var, "@@no_class_var"].each do |cvar|
      ->  { c.send(:class_variable_get, cvar) }.should.raise(NameError)
    end
