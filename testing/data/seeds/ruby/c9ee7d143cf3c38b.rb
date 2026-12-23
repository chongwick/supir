    singleton_class.class_exec do
      def bar(*a, **kw)
        [a, kw]
      end

      ruby2_keywords def bar_anon(*)
        bar(*)
      end
    end

    a = [1, 2]
    kw = {a: 1}
    assert_equal([[1, 2], {a: 1}], bar_anon(*a, **kw))
    assert_equal([1, 2], a)
    assert_equal({a: 1}, kw)
