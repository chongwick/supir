def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def inner_9(*)
    return 1
end
def hot_29(v30 = nil, v31 = nil, *)
    Object.define_method(:run_53) do |*|
        return v31
    end
    return 1
end
v2 = nil
v23 = 0
while true
    puts(v23)
    v28 = nil
    v25 = (!!__php_true(v23) ^ !!__php_true(v28))
    break unless v25
    v23 = (2 + 2)
end
def late_1(v7 = nil, *v8)
    v12 = inner_9()
    return v12
end
puts(2)
v42 = nil
v41 = hot_29(1, v42)
v16 = [v41, 2]
v17 = v16.map(&method(:late_1))
puts(v17)
v18 = nil
v4 = late_1(v18)
puts(v4)
v2 = (-Float::INFINITY)
puts(v2)
