    class DefineMethodSpecClass
      prc = Proc.new { || true }
      define_method("proc_style_test", &prc)
    end

    obj = DefineMethodSpecClass.new
    -> { obj.proc_style_test :arg }.should.raise(ArgumentError)
