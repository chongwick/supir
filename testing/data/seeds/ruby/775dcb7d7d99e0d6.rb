    c = Class.new

    -> {
      c.class_variable_defined?(:invalid_name)
    }.should.raise(NameError)

    -> {
      c.class_variable_defined?("@invalid_name")
    }.should.raise(NameError)
