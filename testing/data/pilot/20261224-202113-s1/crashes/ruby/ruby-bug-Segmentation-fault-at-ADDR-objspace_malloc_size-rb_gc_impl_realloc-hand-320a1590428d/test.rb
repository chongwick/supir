def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v6 = "".ljust(1000, "x")
v8 = (v6 + "%Z")
v9 = Object.new()
v10 = :utc_to_local
v14 = v9.define_singleton_method(v10) do |v12|
    next v12
end
v15 = :local_to_utc
v19 = v9.define_singleton_method(v15) do |v17|
    next v17
end
v20 = :abbr
v29 = v9.define_singleton_method(v20) do |v22|
    v26 = v8.[]=(0, 5, "")
    next "ZZ"
end
v39 = Time.at(0, in: v9)
v40 = v39.strftime(v8)
v35 = "".ljust(1000, "x")
v37 = (v35 + "ZZ")
v41 = __assert(v40, v37)
v47 = "".ljust(10, "z")
v48 = (v8 << v47)
v54 = "".ljust(995, "x")
v56 = (v54 + "%Z")
v62 = "".ljust(10, "z")
v63 = (v56 + v62)
v64 = __assert(v8, v63)
