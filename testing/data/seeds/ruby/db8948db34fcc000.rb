      h = {a: 1}
      case h
      in **rest
        rest.should_not.equal?(h)
        rest.should == h
      end

      case h
      in {**rest}
        rest.should_not.equal?(h)
        rest.should == h
      end
