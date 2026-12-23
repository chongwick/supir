    c = Class.new

    -> { c.send(:class_variable_get, :invalid_name)   }.should.raise(NameError)
    -> { c.send(:class_variable_get, "@invalid_name") }.should.raise(NameError)
