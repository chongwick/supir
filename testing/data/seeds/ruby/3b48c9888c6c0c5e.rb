    assert_valid_syntax("a\n" "|| foo")
    assert_valid_syntax("a\n" "or foo")

    assert_equal(:ok, eval("#{<<~"begin;"}\n#{<<~'end;'}"))
    begin;
      a = false
      if a
      || (a = :ok; true)
        a
      end
    end;

    assert_equal(:ok, eval("#{<<~"begin;"}\n#{<<~'end;'}"))
    begin;
      a = false
      if a
      or (a = :ok; true)
        a
      end
    end;

    assert_syntax_error("a\n||=\n1", /operator/)
