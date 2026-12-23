    assert_valid_syntax("a\n" "&& foo")
    assert_valid_syntax("a\n" "and foo")

    assert_equal(:ok, eval("#{<<~"begin;"}\n#{<<~'end;'}"))
    begin;
      a = true
      if a
      && (a = :ok; true)
        a
      end
    end;

    assert_equal(:ok, eval("#{<<~"begin;"}\n#{<<~'end;'}"))
    begin;
      a = true
      if a
      and (a = :ok; true)
        a
      end
    end;

    assert_syntax_error("a\n&&=\n1", /operator/)
