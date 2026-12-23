def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v4 = ["Shift_JIS", "Windows-31J", "EUC-JP"]
v27 = v4.each() do |v6|
    v10 = ["\\p{\xC4ha}".b, "\\p{ab\xC4}".b, "\\P{\xC4ha}".b]
    v19 = v10.each() do |v12|
        begin
            v14 = v12.b()
            v15 = v14.force_encoding(v6)
            v16 = Regexp.new(v15)
        rescue StandardError => v18
        end
    end
    v21 = "\u{3042}".encode(v6)
    v23 = "00".encode(v6)
    v24 = Regexp.new(v23)
    v25 = v21.match?(v24)
    v26 = __assert(v25)
end
