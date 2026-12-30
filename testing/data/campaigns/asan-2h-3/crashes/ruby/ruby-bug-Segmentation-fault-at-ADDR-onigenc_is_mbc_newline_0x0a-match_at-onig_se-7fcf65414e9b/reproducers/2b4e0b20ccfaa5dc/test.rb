def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __regex(source, flags)
    options = (flags.include?("i") ? 1 : 0) | (flags.include?("x") ? 2 : 0) | (flags.include?("m") ? 4 : 0)
    Regexp.new(source, options)
rescue RegexpError, ArgumentError
    Regexp.new(Regexp.escape(source))
end
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
v2 = __regex("\\s{0,5}(^end)", "")
v4 = v2.=~("def foo; bar end\nend\n")
v5 = __assert(v4, 16)
v7 = __regex("(?:\\r?\\n){0,2}(^--)", "")
v9 = v7.=~("aaaaaaaa")
v10 = __assert(v9, 11)
v12 = __regex(" {0,4}(^abc)", "")
seq_scope ||= binding
v35 = __opaque(seq_scope, "Class.new do\n" \
    "      def respond_to_missing?(id, priv)\n" \
    "        !(id !~ /\\Agadzoks\\d+\\z/) ^ priv\n" \
    "      end\n" \
    "    end")
v36 = v35.new()
v48 = v36.respond_to?("gadzoks16")
v18 = v48.ljust(20, "x")
v20 = (v18 + "abc\nabc\n")
v21 = v12.=~(v20)
v22 = __assert(v21, 24)
v24 = __regex("\\b.{0,3}(^abc)", "")
v30 = "".ljust("20", "x")
v32 = (v30 + "abc\nabc\n")
v33 = v24.=~(v32)
v34 = __assert(v33, 24)
