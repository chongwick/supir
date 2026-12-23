    -> {
      eval %q{$+ = ""}
    }.should.raise(SyntaxError, /Can't set variable \$\+/)
