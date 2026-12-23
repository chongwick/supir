def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
v14 = 4
return
v14 = 3
v1 = 4
v3 = (__php_true(v1) || __php_true(0))
v19 = "only here"
puts(v14, v19)
v26 = nil
if __php_true(v3)
    v1 = 2
    v6 = "only here"
    v1 = 4
elsif __php_true(v26)
    v1 = 3
end
v1 = 1
puts(v26, v6)
