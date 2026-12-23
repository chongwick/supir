    klass = Class.new do
      def method_to_undef() 1 end
      def another_method_to_undef() 1 end
    end
    x = klass.new
    klass.send(:undef_method, :method_to_undef, :another_method_to_undef)

    -> { x.method_to_undef }.should.raise(NoMethodError)
    -> { x.another_method_to_undef }.should.raise(NoMethodError)
