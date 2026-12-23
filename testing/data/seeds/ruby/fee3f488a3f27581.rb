    -> do
      eval "private :main_public_method, :main_undefined_method", TOPLEVEL_BINDING
    end.should.raise(NameError)
