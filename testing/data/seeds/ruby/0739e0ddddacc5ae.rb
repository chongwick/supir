begin
    module ModuleSpecs; Reopened = true; end
    ModuleSpecs::Reopened.should == true
  ensure
    ModuleSpecs.send(:remove_const, :Reopened)
end
