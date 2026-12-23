    no_dog = Class.new
    -> { no_dog.new.instance_variable_set(:c, "cat") }.should.raise(NameError)
