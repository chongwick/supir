    assert_raise(SyntaxError) do
      RubyVM::AbstractSyntaxTree.parse("`\xF8\n\xC0\\u".b)
    end
