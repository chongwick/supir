    assert_syntax_error("#{<<-"{#"}\n#{<<-'};'}", /Invalid yield/)
    {#
      while true
        foo(begin
          1 until yield
        ensure
          nil
        end)
        break
      end
    };
