    methods = Kernel.instance_methods
    methods.should.include?(:module_specs_private_method_on_object_for_kernel_public)
    methods = Object.instance_methods
    methods.should_not.include?(:module_specs_private_method_on_object_for_kernel_public)
