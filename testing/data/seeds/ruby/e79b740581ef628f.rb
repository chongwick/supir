    t = Object.new
    a = []
    blk = proc {|x| a << x }

    # Prevent an "assigned but unused variable" warning
    _ = blk

    def t.[](_)
      yield(:aref)
      nil
    end
    def t.[]=(_, _)
      yield(:aset)
    end
    def t.dummy(_)
    end

    assert_syntax_error("#{<<~"begin;"}\n#{<<~'end;'}", /block arg given in index assignment/)
    begin;
      t[42, &blk] ||= 42
    end;

    assert_syntax_error("#{<<~"begin;"}\n#{<<~'end;'}", /block arg given in index assignment/)
    begin;
      t[42, &blk] ||= t.dummy 42 # command_asgn test
    end;
