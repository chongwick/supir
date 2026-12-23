begin
      module ::ConstantVisibility::ModuleContainer
        module PrivateModule
          X = 1
        end

        PrivateModule::X.should == 1
      end
    ensure
      module ::ConstantVisibility::ModuleContainer
        PrivateModule.send(:remove_const, :X)
      end
end
