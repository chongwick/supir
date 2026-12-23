begin
      module VariableSpecs
        MRHS_VALUES_1, MRHS_VALUES_2 = 1, 2
        MRHS_VALUES_1.should == 1
        MRHS_VALUES_2.should == 2
      end
    ensure
      VariableSpecs.send(:remove_const, :MRHS_VALUES_1)
      VariableSpecs.send(:remove_const, :MRHS_VALUES_2)
end
