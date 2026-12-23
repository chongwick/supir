    -> { false.singleton_method(:foo) }.should.raise(NameError)
    begin
      def (false).foo; end
      -> { false.singleton_method(:foo) }.should.raise(NameError)
    ensure
      FalseClass.send(:remove_method, :foo)
    end
