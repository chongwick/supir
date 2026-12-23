begin
      ::CS_CONST107 = :const107
      ::CS_CONST107.should == :const107
    ensure
      Object.send(:remove_const, :CS_CONST107)
end
