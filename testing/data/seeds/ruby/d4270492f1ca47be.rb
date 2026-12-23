      def m(*args)
        args[0]
      end

      h = {a: 1}
      m(**h).should_not.equal?(h)
      h.should == {a: 1}
