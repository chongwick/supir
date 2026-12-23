    -> do
      trace_var :$Kernel_trace_var_global
    end.should.raise(ArgumentError)
