    captured = nil

    trace_var :$Kernel_trace_var_global, proc {|value| captured = value}

    $Kernel_trace_var_global = 'foo'
    captured.should == 'foo'
