def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
v1 = 0
v8 = (__php_true(v1) ? 1 : 0)
puts(v8)
v1 = ""
v12 = (__php_true(v1) ? 1 : 0)
puts(v12)
v1 = "0"
v16 = (__php_true(v1) ? 1 : 0)
puts(v16)
v1 = []
v20 = (__php_true(v1) ? 1 : 0)
puts(v20)
v1 = (-0.0)
v24 = (__php_true(v1) ? 1 : 0)
puts(v24)
