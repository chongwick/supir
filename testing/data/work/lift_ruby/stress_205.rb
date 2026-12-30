def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
v1 = 1
v9 = __invoke(0)
if __php_true(v9)
    v11 = 2
    v16 = "only here"
else
    v11 = 3
    v11 = 4
end
v2 = 2
puts(v1, v11, v9)
v10 = nil
