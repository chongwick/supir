    code = <<~RUBY
      class << Object.new
        yield
      end
    RUBY

    -> { eval(code) }.should.raise(SyntaxError, /Invalid yield/)
