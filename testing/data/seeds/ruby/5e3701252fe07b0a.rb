    bind = binding
    -> { bind.local_variable_get(:$~) }.should.raise(NameError)
    -> { bind.local_variable_get(:$_) }.should.raise(NameError)
