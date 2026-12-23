def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
v1 = 0
v8 = (__js_true(v1) ? 1 : 0)
puts(v8)
v1 = ""
v12 = (__js_true(v1) ? 1 : 0)
puts(v12)
v1 = "0"
v16 = (__js_true(v1) ? 1 : 0)
puts(v16)
v1 = []
v20 = (__js_true(v1) ? 1 : 0)
puts(v20)
v1 = (-0.0)
v24 = (__js_true(v1) ? 1 : 0)
puts(v24)
