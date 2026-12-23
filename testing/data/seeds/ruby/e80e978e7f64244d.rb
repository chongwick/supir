    -> { true.singleton_method(:foo) }.should.raise(NameError)
    begin
      def (true).foo; end
      -> { true.singleton_method(:foo) }.should.raise(NameError)
    ensure
      TrueClass.send(:remove_method, :foo)
    end
