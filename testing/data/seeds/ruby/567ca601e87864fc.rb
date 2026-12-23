    m = Module.new do
      private :module_specs_public_method_on_object
    end

    m.private_instance_methods(false).should.include?(:module_specs_public_method_on_object)

    # Ensure we did not change Object's method
    Object.private_instance_methods(true).should_not.include?(:module_specs_public_method_on_object)
