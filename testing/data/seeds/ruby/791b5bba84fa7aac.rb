    klass = Class.new do
      def foo
        :ok
      end
    end

    klass.new.foo

    klass.new.instance_eval do
      undef foo
    end

    klass.new.foo
