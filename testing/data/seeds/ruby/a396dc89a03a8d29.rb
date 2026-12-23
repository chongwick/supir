    extend(Module.new{def process(action, ...) 1 end})
    extend(Module.new do
      def process(action, *args)
        args.freeze
        super
      end
      ruby2_keywords :process
    end)

    assert_equal(1, process(:foo, bar: :baz))
