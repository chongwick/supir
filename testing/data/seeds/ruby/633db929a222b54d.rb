    -> do
      eval "public :main_undefined_method", TOPLEVEL_BINDING
    end.should.raise(NameError)
