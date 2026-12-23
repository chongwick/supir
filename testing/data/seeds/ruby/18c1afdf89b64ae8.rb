        obj = Object.new
        def obj.foobar; $specs_uninitialized_global_variable_lazy ||= 42; end

        -> { obj.foobar }.should_not complain(verbose: true)
