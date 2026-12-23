    c = Class.new
    -> { c.send(:class_variable_get, "@@") }.should.raise(NameError)
    -> { c.send(:class_variable_get, :"@@") }.should.raise(NameError)
