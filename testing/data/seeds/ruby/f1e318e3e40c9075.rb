    bind = binding
    -> { bind.local_variable_get(:$0) }.should.raise(NameError)
