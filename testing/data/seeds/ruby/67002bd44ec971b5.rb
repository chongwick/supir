begin
      module VariableSpecs
        (*SINGLE_SPLATTED_RHS) = *1
        SINGLE_SPLATTED_RHS.should == [1]
      end
    ensure
      VariableSpecs.send(:remove_const, :SINGLE_SPLATTED_RHS)
end
