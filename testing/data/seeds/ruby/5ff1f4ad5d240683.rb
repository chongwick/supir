    -> {
      Object.class_variable_get("invalid_cvar_name")
    }.should.raise(NameError) {|e| e.receiver.should.equal?(Object) }
