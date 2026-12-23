def __regex(source, flags)
    options = (flags.include?("i") ? 1 : 0) | (flags.include?("x") ? 2 : 0) | (flags.include?("m") ? 4 : 0)
    Regexp.new(source, options)
rescue RegexpError, ArgumentError
    Regexp.new(Regexp.escape(source))
end
v1 = __regex("(", "im")
v2 = __regex("[z-a]", "im")
v3 = __regex("a/b", "im")
v4 = __regex("\#{x}", "im")
v5 = /^[a-z]+\d*$/im
v6 = __regex("(?<n>a)", "im")
v7 = __regex("[^]", "im")
v8 = __regex("*", "im")
v9 = __regex("\n", "im")
