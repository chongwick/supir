    used_refinements = nil

    m1 = Module.new do
      refine Integer do
        nil
      end
    end

    m2 = Module.new do
      using m1
    end

    Module.new do
      include m2

      used_refinements = Module.used_refinements
    end

    used_refinements.should == []
