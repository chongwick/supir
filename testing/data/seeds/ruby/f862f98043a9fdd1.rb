    code = <<~RUBY
        1.times { yield }
      RUBY

    -> { eval(code) }.should.raise(SyntaxError, /Invalid yield/)
