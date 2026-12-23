      case 0
      in 0 if false
        :foo
      in 0 if true
        :bar
      end.should == :bar
