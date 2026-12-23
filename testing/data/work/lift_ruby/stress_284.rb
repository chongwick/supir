def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
v1 = 5
v8 = 3
puts(v8)
v7 = nil
v8 = 3
begin
    v13 = "only here"
    v1 = (v13 - 0)
end while __js_true([])
