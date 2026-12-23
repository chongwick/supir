begin
      module ::ConstantVisibility::ModuleContainer
        class PrivateClass
          X = 1
        end

        PrivateClass::X.should == 1
      end
    ensure
      module ::ConstantVisibility::ModuleContainer
        PrivateClass.send(:remove_const, :X)
      end
end
