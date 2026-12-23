      eval "public :main_private_method", TOPLEVEL_BINDING
      Object.private_methods(true).should_not.include?(:main_private_method)
