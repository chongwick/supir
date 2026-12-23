def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v3 = "\x810\x902".b.force_encoding("GB18030")
v4 = "\\p{#{v3}lnum}"
v5 = "\\p{A#{v3}num}"
v6 = "[[:#{v3}lnum:]]"
v7 = [v4, v5, v6]
v14 = v7.each() do |v9|
    begin
        v11 = Regexp.new(v9)
    rescue StandardError => v13
    end
end
v24 = Hash
v25 = Class.new(v24)
v26 = v25.new()
v30 = :foo
v32 = (v26[v30] = 42)
v20 = "\\p{ALNUM}".encode("GB18030")
v21 = Regexp.new(v20)
v22 = v32.match?(v21)
v23 = __assert(v22)
