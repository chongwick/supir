    -> {
      eval <<~RUBY
      /./n.match("\303\251".dup.force_encoding('utf-8'))
      RUBY
    }.should complain(%r{historical binary regexp match /.../n against UTF-8 string})
