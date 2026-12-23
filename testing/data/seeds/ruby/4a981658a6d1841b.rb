    m = Module.new do
      public :module_specs_private_method_on_object
    end

    m.public_instance_methods(false).should.include?(:module_specs_private_method_on_object)

    # Ensure we did not change Object's method
    Object.public_instance_methods(true).should_not.include?(:module_specs_private_method_on_object)
