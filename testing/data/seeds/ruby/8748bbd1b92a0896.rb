    trace_var :$Kernel_trace_var_global, '$Kernel_trace_var_extra = true'

    $Kernel_trace_var_global = 'foo'

    $Kernel_trace_var_extra.should == true
