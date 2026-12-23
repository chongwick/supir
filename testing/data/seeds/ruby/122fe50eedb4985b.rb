    sup = Class.new
    sub_normal = Class.new(sup) do
      def foo
        super()
      end
    end
    sub_zsuper = Class.new(sup) do
      def foo
        super
      end
    end

    -> {sub_normal.new.foo}.should.raise(NoMethodError, /super/)
    -> {sub_zsuper.new.foo}.should.raise(NoMethodError, /super/)
