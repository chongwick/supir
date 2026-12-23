    invalid_ivar_name = "invalid_ivar_name"

    -> {
      Object.new.instance_variable_get(invalid_ivar_name)
    }.should.raise(NameError) {|e| e.name.should.equal?(invalid_ivar_name) }
