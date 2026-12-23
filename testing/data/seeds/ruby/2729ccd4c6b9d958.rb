    captured = nil

    trace_var :$Kernel_trace_var_global do |value|
      captured = value
    end

    $Kernel_trace_var_global = 'foo'
    captured.should == 'foo'
