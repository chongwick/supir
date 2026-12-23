    -> { nil.singleton_method(:foo) }.should.raise(NameError)
    begin
      def (nil).foo; end
      -> { nil.singleton_method(:foo) }.should.raise(NameError)
    ensure
      NilClass.send(:remove_method, :foo)
    end
