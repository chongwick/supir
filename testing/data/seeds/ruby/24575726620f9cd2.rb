      def m(**kw) kw; end

      h = nil
      m(**h).should == {}
      m(a: 1, **h).should == {a: 1}

      m(**nil).should == {}
      m(a: 1, **nil).should == {a: 1}
