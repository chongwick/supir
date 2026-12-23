    bind = binding
    -> { bind.local_variable_set(:$~, "") }.should.raise(NameError)
    -> { bind.local_variable_set(:$_, "") }.should.raise(NameError)
