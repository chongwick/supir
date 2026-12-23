begin
      class ::ConstantVisibility::ClassContainer
        class PrivateClass
          X = 1
        end

        PrivateClass::X.should == 1
      end
    ensure
      class ::ConstantVisibility::ClassContainer
        PrivateClass.send(:remove_const, :X)
      end
end
