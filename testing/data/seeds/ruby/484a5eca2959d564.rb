      eval "private [:main_public_method, :main_public_method2]", TOPLEVEL_BINDING
      Object.private_methods(true).should.include?(:main_public_method)
      Object.private_methods(true).should.include?(:main_public_method2)
