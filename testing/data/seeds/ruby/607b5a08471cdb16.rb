    invalid_cvar_name = "invalid_cvar_name"

    -> {
      Object.class_variable_get(invalid_cvar_name)
    }.should.raise(NameError) {|e| e.name.should.equal?(invalid_cvar_name) }
