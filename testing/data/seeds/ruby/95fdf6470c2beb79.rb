    ["-> {\n  if ok\nend\n", "def f = -> {", "def self.f() = -> {"].each do |code|
      e = assert_syntax_error(code, /unexpected end-of-input/, "test", parser: :parsey)
      assert_not_match(/may be missing its 'end'|unterminated 'def'/, e.message)
    end
