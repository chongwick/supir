      mod = Module.new

      mod.module_eval <<-EOC
        order = []
        ConstantSpecsRHS = Module.new
        (order << :lhs; ConstantSpecsRHS)::B = (order << :rhs)
      EOC

      mod::ConstantSpecsRHS::B.should == [:lhs, :rhs]
