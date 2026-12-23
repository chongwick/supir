      object = Object.new
      def object.foo(a:, b:, c:)
        [a, b, c]
      end
      def object.bar(**)
        eval "foo(**)"
      end

      object.bar(a: 1, b: 2, c: 3).should == [1, 2, 3]
