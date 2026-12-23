    code = <<~RUBY
      module YieldSpecs::ModuleWithYield
        yield
      end
    RUBY

    -> { eval(code) }.should.raise(SyntaxError, /Invalid yield/)
