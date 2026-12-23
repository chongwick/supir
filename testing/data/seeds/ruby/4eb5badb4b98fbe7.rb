    m = Module.new

    m.method_defined?(:module_specs_public_method_on_kernel).should == false
