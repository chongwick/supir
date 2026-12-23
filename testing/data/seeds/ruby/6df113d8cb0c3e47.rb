      eval "public [:main_private_method, :main_private_method2]", TOPLEVEL_BINDING
      Object.private_methods(true).should_not.include?(:main_private_method)
      Object.private_methods(true).should_not.include?(:main_private_method2)
