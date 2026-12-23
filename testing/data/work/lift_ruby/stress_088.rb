def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
v1 = false
v14 = 0
if __php_true(v14)
    v1 = 2
    v6 = "only here"
    v1 = 4
    v1 = 3
    return
end
v15 = nil
v17 = nil
v22 = (v15.respond_to?(:call) ? v15.call(v17) : nil)
puts(0, v22)
v13 = nil
