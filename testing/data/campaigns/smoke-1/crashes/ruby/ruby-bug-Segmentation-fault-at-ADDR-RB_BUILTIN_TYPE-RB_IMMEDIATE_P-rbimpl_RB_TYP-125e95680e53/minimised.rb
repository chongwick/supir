def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
begin
    begin
        v158 = IO::Buffer::PAGE_SIZE
        v159 = IO::Buffer.new(v158)
        v162 = v159.slice(2, 8)
        begin
            v166 = v162.resize(0)
        rescue StandardError => v191
        end
        v179 = v162.get_string()
        v180 = __assert(v179, "cdefghij")
    rescue StandardError => v189
    end
rescue StandardError => v187
end
