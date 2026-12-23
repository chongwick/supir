begin
      class ::ConstantVisibility::ClassContainer
        module PrivateModule
          X = 1
        end

        PrivateModule::X.should == 1
      end
    ensure
      class ::ConstantVisibility::ClassContainer
        PrivateModule.send(:remove_const, :X)
      end
end
