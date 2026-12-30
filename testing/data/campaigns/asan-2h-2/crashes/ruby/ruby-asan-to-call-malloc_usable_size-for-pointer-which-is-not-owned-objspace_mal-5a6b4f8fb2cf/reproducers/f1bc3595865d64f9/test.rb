def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v6 = "".ljust(1000, "x")
v8 = (v6 + "%s")
v9 = Object.new()
v10 = :to_s
v18 = v9.define_singleton_method(v10) do
    v15 = v8.[]=(0, 5, "")
    next "y"
end
v21 = [v9]
v22 = (v8 % v21)
v20 = (v6 + "y")
v23 = __assert(v22, v20)
v26 = (5..nil)
v27 = v6[v26]
v29 = (v27 + "%s")
v30 = __assert(v8, v29)
v36 = "".ljust(10, "z")
v37 = (v8 << v36)
v40 = (5..nil)
v41 = v6[v40]
v43 = (v41 + "%s")
v49 = "".ljust(10, "z")
v50 = (v43 + v49)
v51 = __assert(v8, v50)
