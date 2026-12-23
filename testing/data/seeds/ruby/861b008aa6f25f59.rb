    receiver = Object.new

    -> {
      receiver.instance_variable_get("invalid_ivar_name")
    }.should.raise(NameError) {|e| e.receiver.should.equal?(receiver) }
