    base = Class.new do
      def wrapped
        1
      end
    end

    klass = Class.new(base) do
      def wrapped
        super + 1
      end
      private :wrapped
    end

    base.new.wrapped.should == 1
    -> do
      klass.new.wrapped
    end.should.raise(NameError)
