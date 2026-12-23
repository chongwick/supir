    used_refinements = nil

    Module.new do
      used_refinements = Module.used_refinements
    end

    used_refinements.should == []
