    Kernel.public_instance_methods(false).should.include?(
                  :module_specs_private_method_on_object_for_kernel_public)
    Object.public_instance_methods(true).should_not.include?(
                  :module_specs_private_method_on_object_for_kernel_public)
