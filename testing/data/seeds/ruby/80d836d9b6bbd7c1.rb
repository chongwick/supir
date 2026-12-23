begin
      module VariableSpecs
        SINGLE_RHS_1, SINGLE_RHS_2 = 1
        [SINGLE_RHS_1, SINGLE_RHS_2].should == [1, nil]
      end
    ensure
      VariableSpecs.send(:remove_const, :SINGLE_RHS_1)
      VariableSpecs.send(:remove_const, :SINGLE_RHS_2)
end
