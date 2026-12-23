    dog_at = Class.new
    -> { dog_at.new.instance_variable_set(:"@", "cat") }.should.raise(NameError)
