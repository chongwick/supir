    c = Class.new

    -> {
      c.send(:class_variable_set, :invalid_name, "test")
    }.should.raise(NameError)
    -> {
      c.send(:class_variable_set, "@invalid_name", "test")
    }.should.raise(NameError)
