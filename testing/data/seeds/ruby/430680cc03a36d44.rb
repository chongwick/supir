    code = <<~'RUBY'
      # frozen-string-literal: true
      "a#{6*7}c"
    RUBY
    eval(code).should_not.frozen?
