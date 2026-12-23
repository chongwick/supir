      eval "private :main_public_method", TOPLEVEL_BINDING
      Object.private_methods(true).should.include?(:main_public_method)
