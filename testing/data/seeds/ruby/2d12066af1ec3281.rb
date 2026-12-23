    def test(arg)
      case arg
      when /-(.)?/
        $1
      end
    end
    test("-").should == nil
