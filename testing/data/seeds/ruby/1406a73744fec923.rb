    a = Module.new do
      def test(*args)
        super
      end
    end

    b = Module.new do
      def test(a)
        a
      end
    end

    c = Class.new

    b.prepend(a)
    c.include(b)

    assert_equal(1, c.new.test(1))

    b.class_eval do
      begin
        verbose_bak, $VERBOSE = $VERBOSE, nil
        def test
          :test
        end
      ensure
        $VERBOSE = verbose_bak
      end
    end

    assert_equal(:test, c.new.test)
