    digit_dog = Class.new
    -> { digit_dog.new.instance_variable_set(:"@0", "cat") }.should.raise(NameError)
