    code = <<~RUBY
      module BreakSpecs:ModuleWithBreak
        break
      end
    RUBY

    -> { eval(code) }.should.raise(SyntaxError)
