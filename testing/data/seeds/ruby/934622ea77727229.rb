    bind = binding
    -> { bind.local_variable_set(:$0, "") }.should.raise(NameError)
