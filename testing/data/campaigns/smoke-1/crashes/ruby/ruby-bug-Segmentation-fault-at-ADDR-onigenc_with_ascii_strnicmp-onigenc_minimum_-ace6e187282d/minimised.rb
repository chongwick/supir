v3 = "\x810\x902".b.force_encoding("GB18030")
v4 = "\\p{#{v3}lnum}"
v5 = "\\p{A#{v3}num}"
v6 = "[[:#{v3}lnum:]]"
v7 = [v4, v5, v6]
v14 = v7.each() do |v9|
    begin
        v11 = Regexp.new(v9)
    rescue StandardError => v34
    end
end
