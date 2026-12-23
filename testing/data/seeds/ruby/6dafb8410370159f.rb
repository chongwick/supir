begin
      CS_CONST106 = :const106
      CS_CONST106.should == :const106
    ensure
      Object.send(:remove_const, :CS_CONST106)
end
