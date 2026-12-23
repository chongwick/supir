def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
begin
    v2 = IO::Buffer::PAGE_SIZE
    v3 = IO::Buffer.new(v2)
    begin
        v158 = IO::Buffer::PAGE_SIZE
        v159 = IO::Buffer.new(v158)
        v162 = v159.slice(2, 8)
        v163 = v159.free()
        begin
            v166 = v162.resize(0)
        rescue StandardError => v168
        end
        v169 = v162.valid?()
        v170 = (!v169)
        v171 = __assert(v170)
        v172 = IO::Buffer::PAGE_SIZE
        v173 = v159.resize(v172)
        v175 = v159.set_string("abcdefghij")
        v176 = v162.valid?()
        v177 = __assert(v176)
        v179 = v162.get_string()
        v180 = __assert(v179, "cdefghij")
    ensure
        v182 = v159&.null?()
        v183 = (!v182)
        if v183
            v185 = v159&.free()
        end
    end
    v6 = v3.slice(2, 8)
    v7 = v3.free()
    begin
        v10 = v6.resize(0)
    rescue StandardError => v12
    end
    v13 = v6.valid?()
    v14 = (!v13)
    v15 = __assert(v14)
    v16 = IO::Buffer::PAGE_SIZE
    v17 = v3.resize(v16)
    v19 = v3.set_string("abcdefghij")
    v20 = v6.valid?()
    v21 = __assert(v20)
    v23 = v6.get_string()
    v24 = __assert(v23, "cdefghij")
ensure
    v26 = v3&.null?()
    v27 = (!v26)
    if v27
        v29 = v3&.free()
    end
end
def a0(&v34)
end
