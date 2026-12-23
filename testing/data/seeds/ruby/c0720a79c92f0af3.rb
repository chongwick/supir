begin
      module VariableSpecs
        MRHS_VALUES = 1, 2, 3
        MRHS_VALUES.should == [1, 2, 3]
      end
    ensure
      VariableSpecs.send(:remove_const, :MRHS_VALUES)
end
