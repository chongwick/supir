    assert_syntax_error("#{<<-"{#"}\n#{<<-'};'}", /Invalid yield/)
    {#
      a
      return defined? -(1until yield)
    };
