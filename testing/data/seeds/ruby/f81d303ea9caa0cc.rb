      object = Object.new
      def object.foo(a, b, c)
        [a, b, c]
      end
      def object.bar(*)
        eval "foo(*)"
      end

      object.bar(1, 2, 3).should == [1, 2, 3]
