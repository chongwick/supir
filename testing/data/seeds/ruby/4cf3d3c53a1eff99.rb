    Kernel.protected_instance_methods(false).should.include?(
                  :module_specs_public_method_on_object_for_kernel_protected)
    Object.protected_instance_methods(true).should_not.include?(
                  :module_specs_public_method_on_object_for_kernel_protected)
