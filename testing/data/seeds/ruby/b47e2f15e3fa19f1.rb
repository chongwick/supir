    m = Module.new do
      protected :module_specs_public_method_on_object
    end

    m.protected_instance_methods(false).should.include?(:module_specs_public_method_on_object)

    # Ensure we did not change Object's method
    Object.protected_instance_methods(true).should_not.include?(:module_specs_public_method_on_object)
