      Kernel.public_instance_methods(true).should_not.include?(:module_specs_public_method_on_object)

      Kernel.public_instance_methods(false).should.include?(:module_specs_alias_on_kernel)
      Object.public_instance_methods(true).should.include?(:module_specs_alias_on_kernel)
